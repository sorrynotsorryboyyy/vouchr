import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { fr } from "@/dictionaries/fr";
import { hasLocale } from "@/lib/i18n";
import { inviteCode, lookupInvite, memberRange, type InviteInfo } from "@/lib/discord";

const THEMES = fr.waitlist.themeOptions.map((o) => o.value);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const email = str(body.email, 254).toLowerCase();
  const discordUser = str(body.discordUser, 64) || null;
  const serverName = str(body.serverName, 100);
  const serverInvite = str(body.serverInvite, 200);
  const code = inviteCode(serverInvite);
  const theme = str(body.theme, 20);
  const lang = str(body.lang, 5);

  const valid =
    EMAIL_RE.test(email) &&
    serverName.length > 0 &&
    code !== null &&
    THEMES.includes(theme) &&
    hasLocale(lang) &&
    body.consent === true;

  if (!valid) return NextResponse.json({ error: "invalid" }, { status: 400 });

  // The invite gives the server's real member count. If Discord can't be reached,
  // accept the sign-up anyway: the count is filled in later by the stats refresh.
  let info: InviteInfo | null | undefined;
  try {
    info = await lookupInvite(code);
  } catch (err) {
    console.error("invite lookup failed at sign-up", err);
  }
  if (info === null) return NextResponse.json({ error: "invite" }, { status: 400 });

  try {
    const pool = await db();
    await pool.query(
      `INSERT INTO waitlist (email, discord_user, server_name, server_invite, member_range, theme, lang,
                             guild_id, member_count, member_count_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       ON CONFLICT (email, server_name) DO NOTHING`,
      [
        email, discordUser, serverName, serverInvite,
        info ? memberRange(info.memberCount) : "unknown",
        theme, lang,
        info?.guildId ?? null, info?.memberCount ?? null, info ? new Date() : null,
      ]
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("waitlist insert failed", err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
