import "server-only";
import { db } from "./db";
import { inviteCode, lookupInvite, memberRange } from "./discord";

export type NetworkStats = { servers: number; members: number };

/**
 * Servers in the network and their combined members.
 * A server signed up twice (two admins, two emails) counts once.
 * Rows without a known count (signed up before counts existed) fall back to the floor of their range.
 */
export async function getNetworkStats(): Promise<NetworkStats> {
  const pool = await db();
  const { rows } = await pool.query<{ servers: number; members: string }>(
    `SELECT COUNT(*)::int AS servers, COALESCE(SUM(members), 0) AS members
     FROM (
       SELECT MAX(COALESCE(member_count, CASE member_range
                WHEN '100-1k' THEN 100 WHEN '1k-10k' THEN 1000 WHEN 'gt10k' THEN 10000 ELSE 0 END)) AS members
       FROM waitlist
       GROUP BY COALESCE(guild_id, lower(server_name))
     ) s`
  );
  return { servers: rows[0]?.servers ?? 0, members: Number(rows[0]?.members ?? 0) };
}

const STALE_AFTER = "12 hours";
const BATCH = 5;

/** Refreshes the member counts of the few servers whose count is the oldest. */
export async function refreshStaleCounts() {
  const pool = await db();
  const { rows } = await pool.query<{ id: number; server_invite: string }>(
    `SELECT id, server_invite FROM waitlist
     WHERE server_invite IS NOT NULL
       AND (member_count_at IS NULL OR member_count_at < now() - $1::interval)
     ORDER BY member_count_at NULLS FIRST
     LIMIT $2`,
    [STALE_AFTER, BATCH]
  );

  for (const row of rows) {
    const code = inviteCode(row.server_invite);
    let info;
    try {
      info = code ? await lookupInvite(code) : null;
    } catch (err) {
      console.error("member count refresh stopped", err);
      return; // Rate-limited or Discord unreachable: try again on a later request.
    }
    if (info) {
      await pool.query(
        `UPDATE waitlist SET guild_id = $2, member_count = $3, member_range = $4, member_count_at = now() WHERE id = $1`,
        [row.id, info.guildId, info.memberCount, memberRange(info.memberCount)]
      );
    } else {
      // Invite expired or revoked: keep the last known count, don't retry before the next window.
      await pool.query(`UPDATE waitlist SET member_count_at = now() WHERE id = $1`, [row.id]);
    }
  }
}
