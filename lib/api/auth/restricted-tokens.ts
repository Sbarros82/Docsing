import { z } from "zod";

export const RestrictedTokenSubjectTypeSchema = z.enum(["user", "machine"]);

export type RestrictedTokenSubjectType = z.infer<typeof RestrictedTokenSubjectTypeSchema>;

export function parseRestrictedTokenSubjectType(
  value: string | null | undefined,
): RestrictedTokenSubjectType {
  const result = RestrictedTokenSubjectTypeSchema.safeParse(value);
  return result.success ? result.data : "user";
}

export async function revokeUserBoundTeamTokens(
  _userId: string,
  _teamId: string,
): Promise<void> {
  // stub — token revocation not implemented locally
}
