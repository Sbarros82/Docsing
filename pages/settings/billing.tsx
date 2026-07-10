import { CheckCircle2, Infinity as InfinityIcon, Server } from "lucide-react";

import AppLayout from "@/components/layouts/app";
import { SettingsHeader } from "@/components/settings/settings-header";

export default function Billing() {
  return (
    <AppLayout>
      <main className="relative mx-2 mb-10 mt-4 space-y-8 overflow-hidden px-1 sm:mx-3 md:mx-5 md:mt-5 lg:mx-7 lg:mt-8 xl:mx-10">
        <SettingsHeader />

        <div className="rounded-xl border border-border bg-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-full bg-emerald-100 p-2 dark:bg-emerald-900/30">
              <Server className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Modo Self-hosted</h2>
              <p className="text-sm text-muted-foreground">
                Esta instância está rodando sem limites de plano.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Documentos ilimitados",
              "Links ilimitados",
              "Data rooms ilimitados",
              "Usuários ilimitados",
              "NDA / Acordos",
              "Campos customizados",
              "Watermark em documentos",
              "Proteção contra captura de tela",
              "Conversas com visitantes",
              "Domínios customizados",
              "Autenticação por e-mail",
              "Allow / Deny list",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">
            <InfinityIcon className="h-4 w-4 shrink-0" />
            <span>
              Todas as funcionalidades estão habilitadas via{" "}
              <code className="rounded bg-background px-1 py-0.5 font-mono text-xs">
                SELF_HOSTED=true
              </code>{" "}
              no arquivo <code className="rounded bg-background px-1 py-0.5 font-mono text-xs">.env</code>.
            </span>
          </div>
        </div>
      </main>
    </AppLayout>
  );
}

