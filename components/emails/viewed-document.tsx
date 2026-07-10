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

export default function ViewedDocument({
  documentId = "123",
  documentName = "Proposta Comercial",
  linkName = "Proposta Comercial",
  viewerEmail,
  locationString,
}: {
  documentId: string;
  documentName: string;
  linkName: string;
  viewerEmail: string | null;
  locationString?: string;
}) {
  return (
    <Html>
      <Head />
      <Preview>Alguém visualizou seu documento</Preview>
      <Tailwind>
        <Body className="mx-auto my-auto bg-white font-sans">
          <Container className="mx-auto my-10 w-[465px] p-5">
            <Text className="mx-0 mb-8 mt-4 p-0 text-center text-2xl font-normal">
              <span className="font-bold tracking-tighter">{COMPANY_NAME}</span>
            </Text>
            <Text className="mx-0 my-7 p-0 text-center text-xl font-semibold text-black">
              Novo Visitante no Documento
            </Text>
            <Text className="text-sm leading-6 text-black">
              Seu documento{" "}
              <span className="font-semibold">{documentName}</span> foi
              visualizado por{" "}
              <span className="font-semibold">
                {viewerEmail ? `${viewerEmail}` : `alguém`}
              </span>
              {locationString ? (
                <span>
                  {" "}
                  em <span className="font-semibold">{locationString}</span>
                </span>
              ) : null}{" "}
              pelo link <span className="font-semibold">{linkName}</span>.
            </Text>
            <Text className="text-sm leading-6 text-black">
              Acesse os detalhes de engajamento — tempo por página e duração
              total — no painel de analytics.
            </Text>
            <Section className="my-8 text-center">
              <Button
                className="rounded bg-black text-center text-xs font-semibold text-white no-underline"
                href={`${BASE_URL}/documents/${documentId}`}
                style={{ padding: "12px 20px" }}
              >
                Ver analytics do documento
              </Button>
            </Section>
            <Footer
              footerText={
                <>
                  Para parar as notificações deste link, edite o link e
                  desmarque &quot;Receber notificação por e-mail&quot;.
                </>
              }
            />
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

