import { useTeam } from "@/context/team-context";
import { CheckCircle2, Clock, Eye, FilePen, XCircle } from "lucide-react";
import useSWR from "swr";

import { fetcher } from "@/lib/utils";

import { ContractsTable } from "@/components/contracts/contracts-table";
import AppLayout from "@/components/layouts/app";

import type { Contract, ContractStatus } from "../api/teams/[teamId]/contracts";

const STATUS_SUMMARY: {
  status: ContractStatus;
  label: string;
  icon: React.ElementType;
  color: string;
}[] = [
  {
    status: "sent",
    label: "Enviados",
    icon: Clock,
    color: "text-blue-500",
  },
  {
    status: "viewed",
    label: "Vistos",
    icon: Eye,
    color: "text-amber-500",
  },
  {
    status: "signing",
    label: "Assinando",
    icon: FilePen,
    color: "text-purple-500",
  },
  {
    status: "signed",
    label: "Assinados",
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
  {
    status: "expired",
    label: "Expirados",
    icon: XCircle,
    color: "text-red-500",
  },
];

export default function ContractsPage() {
  const teamInfo = useTeam();
  const teamId = teamInfo?.currentTeam?.id;

  const { data: contracts, isLoading } = useSWR<Contract[]>(
    teamId ? `/api/teams/${teamId}/contracts` : null,
    fetcher,
    { revalidateOnFocus: false },
  );

  const all = contracts ?? [];

  // Contadores por status para o summary bar
  const counts = STATUS_SUMMARY.reduce(
    (acc, { status }) => {
      acc[status] = all.filter((c) => c.status === status).length;
      return acc;
    },
    {} as Record<ContractStatus, number>,
  );

  const totalCount = all.length;
  const signedCount = counts.signed ?? 0;
  const signRate =
    totalCount > 0 ? Math.round((signedCount / totalCount) * 100) : 0;

  return (
    <AppLayout>
      <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Contratos
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Acompanhe o status de todos os contratos enviados para assinatura.
            </p>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STATUS_SUMMARY.map(({ status, label, icon: Icon, color }) => (
            <div
              key={status}
              className="rounded-xl border border-border bg-card px-4 py-4"
            >
              <div className="flex items-center gap-2">
                <Icon className={`h-4 w-4 ${color}`} />
                <span className="text-xs font-medium text-muted-foreground">
                  {label}
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold text-foreground">
                {isLoading ? "—" : (counts[status] ?? 0)}
              </p>
            </div>
          ))}
        </div>

        {/* Taxa de assinatura */}
        {!isLoading && totalCount > 0 && (
          <div className="rounded-xl border border-border bg-card px-5 py-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">
                Taxa de assinatura
              </span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                {signRate}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-700"
                style={{ width: `${signRate}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              {signedCount} de {totalCount} contratos assinados
            </p>
          </div>
        )}

        {/* Tabela */}
        <ContractsTable contracts={all} isLoading={isLoading} />
      </div>
    </AppLayout>
  );
}
