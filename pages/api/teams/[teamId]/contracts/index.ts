import { NextApiRequest, NextApiResponse } from "next";

import { authOptions } from "@/lib/auth/auth-options";
import prisma from "@/lib/prisma";
import { CustomUser } from "@/lib/types";
import { getServerSession } from "next-auth/next";

export type ContractStatus =
  | "sent"
  | "viewed"
  | "signing"
  | "signed"
  | "expired";

export type Contract = {
  id: string; // link ID
  documentId: string | null;
  documentName: string;
  linkName: string | null;
  createdAt: Date;
  expiresAt: Date | null;
  viewerEmail: string | null;
  viewCount: number;
  status: ContractStatus;
  agreementId: string | null;
  signingStatus: string | null;
  signedAt: Date | null;
};

/** Calcula o status do contrato a partir dos dados do link + views + agreement */
function deriveStatus(
  expiresAt: Date | null,
  viewCount: number,
  signingStatus: string | null,
  signedAt: Date | null,
): ContractStatus {
  const now = new Date();

  if (signingStatus === "COMPLETED" || signedAt) return "signed";
  if (signingStatus === "PENDING") return "signing";
  if (expiresAt && expiresAt < now) return "expired";
  if (viewCount > 0) return "viewed";
  return "sent";
}

export default async function handle(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  const session = await getServerSession(req, res, authOptions);
  if (!session) {
    return res.status(401).end("Unauthorized");
  }

  const { teamId } = req.query as { teamId: string };
  const userId = (session.user as CustomUser).id;

  // Verifica que o usuário pertence ao time
  const team = await prisma.team.findUnique({
    where: {
      id: teamId,
      users: { some: { userId } },
    },
    select: { id: true },
  });

  if (!team) {
    return res.status(403).end("Forbidden");
  }

  try {
    // Busca todos os links com enableAgreement = true deste time
    const links = await prisma.link.findMany({
      where: {
        teamId,
        enableAgreement: true,
        isArchived: false,
        deletedAt: null,
      },
      select: {
        id: true,
        name: true,
        createdAt: true,
        expiresAt: true,
        documentId: true,
        document: {
          select: { name: true },
        },
        views: {
          select: {
            id: true,
            viewerEmail: true,
            viewedAt: true,
            agreementResponse: {
              select: {
                signingStatus: true,
                signedAt: true,
                completedAt: true,
                signerEmail: true,
              },
            },
          },
          orderBy: { viewedAt: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const contracts: Contract[] = links.map((link) => {
      const viewCount = link.views.length;

      // Pega a view mais recente com resposta de assinatura, ou a primeira view
      const signedView = link.views.find(
        (v) =>
          v.agreementResponse?.signingStatus === "COMPLETED" ||
          v.agreementResponse?.signedAt,
      );
      const latestViewWithAgreement =
        signedView ?? link.views.find((v) => v.agreementResponse) ?? null;

      const signingStatus =
        latestViewWithAgreement?.agreementResponse?.signingStatus ?? null;
      const signedAt =
        latestViewWithAgreement?.agreementResponse?.signedAt ?? null;
      const viewerEmail =
        signedView?.agreementResponse?.signerEmail ??
        latestViewWithAgreement?.agreementResponse?.signerEmail ??
        link.views[0]?.viewerEmail ??
        null;

      const status = deriveStatus(
        link.expiresAt,
        viewCount,
        signingStatus,
        signedAt,
      );

      return {
        id: link.id,
        documentId: link.documentId,
        documentName: link.document?.name ?? "Documento sem título",
        linkName: link.name,
        createdAt: link.createdAt,
        expiresAt: link.expiresAt,
        viewerEmail,
        viewCount,
        status,
        agreementId: null,
        signingStatus,
        signedAt,
      };
    });

    return res.status(200).json(contracts);
  } catch (error) {
    console.error("[contracts] Error fetching contracts:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
