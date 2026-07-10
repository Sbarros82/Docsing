import React from "react";

import { Hr, Link, Section, Text } from "react-email";

const COMPANY_NAME =
  process.env.NEXT_PUBLIC_COMPANY_NAME ?? "Papermark";
const COMPANY_URL =
  process.env.NEXT_PUBLIC_BASE_URL ?? "https://papermark.io";

export const Footer = ({
  withAddress = false,
  marketing = false,
  footerText = "Se tiver dúvidas ou feedback sobre este e-mail, basta responder a esta mensagem.",
}: {
  withAddress?: boolean;
  marketing?: boolean;
  footerText?: string | React.ReactNode;
}) => {
  if (marketing) {
    return (
      <>
        <Hr className="mx-0 my-6 w-full border border-neutral-200" />
        <Text className="text-[12px] leading-6 text-neutral-500">
          Enviamos atualizações de produto uma vez por mês — sem spam, sem
          excessos. Não quer mais receber estes e-mails?{" "}
          <Link
            className="text-neutral-700 underline"
            href={`${COMPANY_URL}/account/general`}
          >
            Cancele a inscrição aqui.
          </Link>
        </Text>
        <Text className="text-[12px] text-neutral-500">
          {COMPANY_NAME}
        </Text>
      </>
    );
  }

  return (
    <>
      <Hr />
      <Section className="text-gray-400">
        <Text className="text-xs">
          © {new Date().getFullYear()} {COMPANY_NAME}. Todos os direitos
          reservados.
        </Text>
        <Text className="text-xs">{footerText}</Text>
      </Section>
    </>
  );
};

