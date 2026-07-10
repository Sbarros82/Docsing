import { useRef } from "react";

export type LogoTone = "light" | "dark";

export function useLogoTone(_src?: string | null) {
  const imgProps = {
    ref: useRef<HTMLImageElement>(null),
  };
  return { tone: "dark" as LogoTone, imgProps };
}
