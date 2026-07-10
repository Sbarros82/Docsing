import React from "react";

import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
} from "react-email";

import { Footer } from "./shared/footer";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ?? "https://app.papermark.com";
const COMPANY_NAME =
  process.env.NEXT_PUBLIC_COMPANY_NAME ?? "Papermark";

export default function ContractReminder({
  documentName = "Contrato de Prestação de Serviços",
  linkId = "abc123",
  documentId = "doc123",
  daysPending = 3,
  viewerEmail,
}: {
  documentName: string;
  linkId: string;
  documentId: string;
  daysPending: number;
  viewerEmail?: string | null;
}) {
  return (
    <Html>
      <Head />
      <Preview>Lembrete: contrato pendente de assinatura</Preview>
      <Tailwind>
        <Body className="mx-auto my-auto bg-white font-sans">
          <Container className="mx-auto my-10 w-[465px] p-5">
            <Text className="mx-0 mb-8 mt-4 p-0 text-center text-2xl font-normal">
              <span className="font-bold tracking-tighter">{COMPANY_NAME}</span>
            </Text>

            {/* Ícone de aviso */}
            <Section className="my-6 text-center">
              <span style={{ fontSize: "40px" }}>⏳</span>
            </Section>

            <Text className="mx-0 my-4 p-0 text-center text-xl font-semibold text-black">
              Contrato aguardando assinatura
            </Text>

            <Text className="text-sm leading-6 text-black">
              O documento <span className="font-semibold">{documentName}</span>{" "}
              foi enviado há{" "}
              <span className="font-semibold">
                {daysPending} {daysPending === 1 ? "dia" : "dias"}
              </span>{" "}
              e ainda não foi assinado.
            </Text>

            {viewerEmail && (
              <Text className="text-sm leading-6 text-black">
                Destinatário:{" "}
                <span className="font-semibold">{viewerEmail}</span>
              </Text>
            )}

            <Text className="text-sm leading-6 text-neutral-600">
              Recomendamos entrar em contato com o destinatário ou verificar o
              status do contrato no painel de contratos.
            </Text>

            <Section className="my-8 text-center">
              <Button
                className="rounded bg-black text-center text-xs font-semibold text-white no-underline"
                href={`${BASE_URL}/contracts`}
                style={{ padding: "12px 20px" }}
              >
                Ver painel de contratos
              </Button>
            </Section>

            <Text className="text-center text-xs text-neutral-400">
              ou acesse diretamente:{" "}
              <a
                href={`${BASE_URL}/documents/${documentId}`}
                className="text-neutral-600 underline"
              >
                analytics do documento
              </a>
            </Text>

            <Footer
              footerText="Este é um lembrete automático do sistema de contratos."
            />
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
