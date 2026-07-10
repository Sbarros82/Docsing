import prisma from "@/lib/prisma";

/**
 * Returns true when the user is an ADMIN of at least one
 * "datarooms-unlimited" team.  Members of such a team may create
 * additional teams without any cap.
 */
export async function canCreateUnlimitedTeam(userId: string): Promise<boolean> {
  const count = await prisma.userTeam.count({
    where: {
      userId,
      role: "ADMIN",
      team: {
        plan: "datarooms-unlimited",
      },
    },
  });

  return count > 0;
}
