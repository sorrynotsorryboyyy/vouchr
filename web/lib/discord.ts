import "server-only";

const INVITE_RE = /^(?:https?:\/\/)?(?:www\.)?(?:discord\.gg|discord(?:app)?\.com\/invite)\/([\w-]+)\/?$/i;

/** Extracts the code from a discord.gg / discord.com/invite link, or null if it isn't one. */
export function inviteCode(url: string): string | null {
  return url.trim().match(INVITE_RE)?.[1] ?? null;
}

export type InviteInfo = { guildId: string; guildName: string; memberCount: number };

/**
 * Looks up a public invite with Discord's unauthenticated API.
 * Returns null when the invite doesn't exist (expired, revoked, not a server);
 * throws on network errors or rate limits, so callers can retry later.
 */
export async function lookupInvite(code: string): Promise<InviteInfo | null> {
  const res = await fetch(
    `https://discord.com/api/v10/invites/${encodeURIComponent(code)}?with_counts=true`,
    { cache: "no-store", signal: AbortSignal.timeout(5000) }
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Discord invite lookup failed: ${res.status}`);
  const d = await res.json();
  if (!d?.guild?.id || typeof d.approximate_member_count !== "number") return null;
  return { guildId: String(d.guild.id), guildName: String(d.guild.name ?? ""), memberCount: d.approximate_member_count };
}

/** Member-count bucket kept for the CSV export. */
export function memberRange(count: number) {
  return count < 100 ? "lt100" : count < 1000 ? "100-1k" : count < 10000 ? "1k-10k" : "gt10k";
}
