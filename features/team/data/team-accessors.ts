import { teamMembers } from "@/data/team";

export async function getFeaturedTeamMembers() {
  return teamMembers
    .filter(
      (member) =>
        member.featured &&
        (process.env.NODE_ENV !== "production" || !member.isDemo),
    )
    .sort((first, second) => first.order - second.order)
    .slice(0, 4);
}
