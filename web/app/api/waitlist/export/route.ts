import { timingSafeEqual } from "node:crypto";
import { db } from "@/lib/db";

function authorized(token: string | null) {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected || !token) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

const csvCell = (v: unknown) => {
  const s = v instanceof Date ? v.toISOString() : String(v ?? "");
  // Quote every cell and neutralise spreadsheet formulas.
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
};

/** GET /api/waitlist/export?token=ADMIN_TOKEN → CSV of all sign-ups. */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  if (!authorized(token)) return new Response("Unauthorized", { status: 401 });

  const pool = await db();
  const { rows } = await pool.query(
    `SELECT created_at, email, discord_user, server_name, server_invite, guild_id, member_count, member_count_at,
            member_range, theme, lang
     FROM waitlist ORDER BY created_at`
  );

  const header = [
    "created_at", "email", "discord_user", "server_name", "server_invite", "guild_id", "member_count",
    "member_count_at", "member_range", "theme", "lang",
  ];
  const lines = [header.join(","), ...rows.map((r) => header.map((h) => csvCell(r[h])).join(","))];

  return new Response("﻿" + lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="vouchr-waitlist.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
