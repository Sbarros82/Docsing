import prisma from "@/lib/prisma";

/**
 * Maximum number of teams a "datarooms-premium" admin may own.
 */
export const PREMIUM_TEAM_LIMIT = 3;

export interface PremiumTeamEligibility {
  /** User is admin of at least one datarooms-premium team. */
  isPremiumAdmin: boolean;
  /** User has not yet reached PREMIUM_TEAM_LIMIT and may create another team. */
  canCreate: boolean;
}

/**
 * Returns eligibility info for a user who might be a datarooms-premium admin,
 * or null when the user has no datarooms-premium teams at all.
 */
export async function getPremiumTeamEligibility(
  userId: string,
): Promise<PremiumTeamEligibility | null> {
  const premiumAdminCount = await prisma.userTeam.count({
    where: {
      userId,
      role: "ADMIN",
      team: {
        plan: "datarooms-premium",
      },
    },
  });

  if (premiumAdminCount === 0) {
    return null;
  }

  // Count how many teams this user already owns (any plan) to enforce the cap.
  const totalOwnedTeams = await prisma.userTeam.count({
    where: {
      userId,
      role: "ADMIN",
    },
  });

  return {
    isPremiumAdmin: true,
    canCreate: totalOwnedTeams < PREMIUM_TEAM_LIMIT,
  };
}
