"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";

import { LocaleProvider } from "@/context/locale-context";
import { ThemeProvider } from "@/components/theme-provider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <LocaleProvider>
          <main>
            <Toaster closeButton richColors theme="system" />
            <div>{children}</div>
          </main>
        </LocaleProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
