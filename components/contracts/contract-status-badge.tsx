import { cn } from "@/lib/utils";

import type { ContractStatus } from "@/pages/api/teams/[teamId]/contracts";

const STATUS_CONFIG: Record<
  ContractStatus,
  { label: string; className: string; dot: string }
> = {
  sent: {
    label: "Enviado",
    className:
      "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-900/20 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  viewed: {
    label: "Visto",
    className:
      "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-900/20 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  signing: {
    label: "Assinando",
    className:
      "bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-900/20 dark:text-purple-400",
    dot: "bg-purple-500",
  },
  signed: {
    label: "Assinado",
    className:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-900/20 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  expired: {
    label: "Expirado",
    className:
      "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/20 dark:text-red-400",
    dot: "bg-red-500",
  },
};

export function ContractStatusBadge({ status }: { status: ContractStatus }) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
        config.className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
      {config.label}
    </span>
  );
}
