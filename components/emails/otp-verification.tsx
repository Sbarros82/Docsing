import React from "react";

import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Section,
  Tailwind,
  Text,
} from "react-email";

const COMPANY_NAME =
  process.env.NEXT_PUBLIC_COMPANY_NAME ?? "Papermark";

export default function OtpEmailVerification({
  email = "test@example.co",
  code = "123456",
  isDataroom = false,
  logo,
}: {
  email: string;
  code: string;
  isDataroom: boolean;
  logo?: string;
}) {
  const resourceLabel = isDataroom ? "data room" : "documento";

  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="mx-auto my-auto bg-white font-sans">
          <Container className="mx-auto my-10 max-w-[600px] rounded border border-solid border-neutral-200 px-10 py-5">
            <Section className="mt-8">
              {logo ? (
                <Img src={logo} alt="Logo" width="120" height="36" />
              ) : (
                <Text className="text-2xl font-bold tracking-tighter">
                  {COMPANY_NAME}
                </Text>
              )}
            </Section>
            <Text className="mx-0 my-7 p-0 text-xl font-semibold text-black">
              Seu código de verificação
            </Text>
            <Text className="text-sm leading-6 text-neutral-600">
              Um código de verificação foi solicitado para acessar o{" "}
              {resourceLabel} compartilhado com você. Use este código para
              continuar:
            </Text>
            <Section className="my-6">
              <Text
                className="m-0 rounded-lg bg-neutral-100 px-4 py-3 text-center text-xl font-semibold text-black"
                style={{
                  fontFamily:
                    "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
                  letterSpacing: "0.15em",
                }}
              >
                {code}
              </Text>
            </Section>
            <Text className="text-sm leading-6 text-neutral-600">
              Este código expira em 10 minutos.
            </Text>
            <Text className="mt-4 text-sm leading-5 text-neutral-500">
              Este e-mail foi enviado para{" "}
              <span className="text-black">{email}</span>. Se você não
              solicitou esse acesso, ignore este e-mail.
            </Text>
            <Hr className="my-6" />
            <Section className="text-gray-400">
              <Text className="text-xs text-neutral-500">
                © {new Date().getFullYear()} {COMPANY_NAME}. Todos os direitos
                reservados.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

