import { useTeam } from "@/context/team-context";
import useSWR from "swr";
import { z } from "zod";

import { usePlan } from "@/lib/swr/use-billing";
import { fetcher } from "@/lib/utils";

import { configSchema } from "./server";

export type LimitProps = z.infer<typeof configSchema> & {
  usage: {
    documents: number;
    links: number;
    users: number;
  };
  dataroomUpload: boolean;
};

export function useLimits() {
  const teamInfo = useTeam();
  const { isFree, isTrial, isPaused } = usePlan();
  const teamId = teamInfo?.currentTeam?.id;

  // In self-hosted mode, Stripe is not configured — never show upgrade prompts
  const isSelfHosted =
    typeof window !== "undefined"
      ? false // evaluated server-side only; client always uses limits API
      : process.env.SELF_HOSTED === "true" || !process.env.STRIPE_SECRET_KEY;

  const { data, error } = useSWR<LimitProps | null>(
    teamId && `/api/teams/${teamId}/limits`,
    fetcher,
    {
      dedupingInterval: 30000,
    },
  );

  const canAddDocuments = data?.documents
    ? data?.usage?.documents < data?.documents
    : true;
  const canAddLinks = data?.links ? data?.usage?.links < data?.links : true;
  const canAddUsers = data?.users ? data?.usage?.users < data?.users : true;

  // Never show upgrade modal when limits API returns unlimited (self-hosted)
  const hasUnlimitedDocuments = data?.documents === undefined || data?.documents === null || !isFinite(data.documents as number);
  const showUpgradePlanModal =
    !hasUnlimitedDocuments &&
    ((isFree && !isTrial) || (isTrial && !canAddUsers));

  return {
    showUpgradePlanModal,
    limits: data,
    canAddDocuments,
    canAddLinks,
    canAddUsers,
    isPaused,
    error,
    loading: !data && !error,
  };
}

