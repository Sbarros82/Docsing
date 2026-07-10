import { logger, schedules } from "@trigger.dev/sdk";
import { Resend } from "resend";

import ContractReminder from "@/components/emails/contract-reminder";
import prisma from "@/lib/prisma";

/** Quantidade de dias sem assinatura antes de enviar o lembrete */
const DAYS_PENDING_THRESHOLD =
  parseInt(process.env.CONTRACT_REMINDER_DAYS ?? "3", 10);

const resend = new Resend(process.env.RESEND_API_KEY);

const COMPANY_NAME =
  process.env.NEXT_PUBLIC_COMPANY_NAME ?? "Papermark";
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "noreply@papermark.io";

export const contractReminderJob = schedules.task({
  id: "contract-reminder",
  // Roda diariamente às 9h UTC (6h BRT)
  cron: "0 9 * * *",
  run: async (payload) => {
    logger.info("Iniciando verificação de contratos pendentes", {
      timestamp: payload.timestamp,
      daysPendingThreshold: DAYS_PENDING_THRESHOLD,
    });

    const thresholdDate = new Date();
    thresholdDate.setDate(thresholdDate.getDate() - DAYS_PENDING_THRESHOLD);

    try {
      // Busca links com acordo habilitado, criados antes do threshold,
      // que ainda não foram assinados
      const pendingLinks = await prisma.link.findMany({
        where: {
          enableAgreement: true,
          isArchived: false,
          deletedAt: null,
          createdAt: { lte: thresholdDate },
          views: {
            some: {
              // Garante que houve pelo menos uma visita
              viewedAt: { not: undefined },
            },
          },
        },
        select: {
          id: true,
          name: true,
          createdAt: true,
          documentId: true,
          teamId: true,
          document: { select: { name: true } },
          team: {
            select: {
              users: {
                where: { role: { in: ["ADMIN", "MANAGER"] } },
                select: { user: { select: { email: true, name: true } } },
                take: 5,
              },
            },
          },
          views: {
            select: {
              viewerEmail: true,
              agreementResponse: {
                select: { signingStatus: true, signedAt: true },
              },
            },
            orderBy: { viewedAt: "desc" },
          },
        },
      });

      // Filtra apenas os que realmente não têm assinatura completa
      const unsigned = pendingLinks.filter((link) => {
        const hasCompleted = link.views.some(
          (v) =>
            v.agreementResponse?.signingStatus === "COMPLETED" ||
            v.agreementResponse?.signedAt,
        );
        return !hasCompleted;
      });

      logger.info(`Contratos pendentes encontrados: ${unsigned.length}`);

      let sentCount = 0;
      let errorCount = 0;

      for (const link of unsigned) {
        const daysPending = Math.floor(
          (Date.now() - new Date(link.createdAt).getTime()) /
            (1000 * 60 * 60 * 24),
        );

        const viewerEmail =
          link.views.find((v) => v.viewerEmail)?.viewerEmail ?? null;

        // Coleta e-mails dos admins do time para notificar
        const adminEmails = (link.team?.users ?? [])
          .map((u) => u.user.email)
          .filter((e): e is string => !!e);

        if (adminEmails.length === 0) {
          logger.warn("Nenhum admin encontrado para o link", {
            linkId: link.id,
          });
          continue;
        }

        try {
          await resend.emails.send({
            from: `${COMPANY_NAME} <${FROM_EMAIL}>`,
            to: adminEmails,
            subject: `⏳ Lembrete: "${link.document?.name ?? link.name}" aguarda assinatura há ${daysPending} dias`,
            react: ContractReminder({
              documentName: link.document?.name ?? link.name ?? "Documento",
              linkId: link.id,
              documentId: link.documentId ?? "",
              daysPending,
              viewerEmail,
            }),
          });

          logger.info("Lembrete enviado", {
            linkId: link.id,
            to: adminEmails,
            daysPending,
          });

          sentCount++;
        } catch (emailError) {
          logger.error("Erro ao enviar lembrete", {
            linkId: link.id,
            error:
              emailError instanceof Error
                ? emailError.message
                : String(emailError),
          });
          errorCount++;
        }
      }

      return {
        totalPending: unsigned.length,
        sentCount,
        errorCount,
      };
    } catch (error) {
      logger.error("Falha no job de lembretes de contratos", {
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  },
});
