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

export default function TeamInvitation({
  senderName,
  senderEmail,
  teamName,
  url = BASE_URL,
}: {
  senderName: string;
  senderEmail: string;
  teamName: string;
  url: string;
}) {
  return (
    <Html>
      <Head />
      <Preview>Você foi convidado para um time</Preview>
      <Tailwind>
        <Body className="mx-auto my-auto bg-white font-sans">
          <Container className="mx-auto my-10 w-[465px] p-5">
            <Text className="mx-0 mb-8 mt-4 p-0 text-center text-2xl font-normal">
              <span className="font-bold tracking-tighter">{COMPANY_NAME}</span>
            </Text>
            <Text className="mx-0 mb-8 mt-4 p-0 text-center text-xl">
              {`Junte-se ao time ${teamName}`}
            </Text>
            <Text className="text-sm leading-6 text-black">Olá!</Text>
            <Text className="text-sm leading-6 text-black">
              <span className="font-semibold">{senderName}</span> ({senderEmail}
              ) te convidou para fazer parte do time{" "}
              <span className="font-semibold">{teamName}</span> em{" "}
              <span className="font-semibold">{COMPANY_NAME}</span>.
            </Text>
            <Section className="my-8 text-center">
              <Button
                className="rounded bg-black text-center text-xs font-semibold text-white no-underline"
                href={url}
                style={{ padding: "12px 20px" }}
              >
                Entrar no time
              </Button>
            </Section>
            <Text className="text-sm leading-6 text-black">
              ou copie e cole esta URL no seu navegador:
            </Text>
            <Text className="max-w-sm flex-wrap break-words font-medium text-purple-600 no-underline">
              {url.replace(/^https?:\/\//, "")}
            </Text>
            <Footer />
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

