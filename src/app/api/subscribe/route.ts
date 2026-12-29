import { NextResponse } from "next/server";
import { writeFile } from "@/lib/store";

export async function POST(req: Request) {
  const { email, source, website } = await req.json().catch(() => ({}));
  if (website) return NextResponse.json({ ok: true }); // hidden field only bots fill
  if (typeof email !== "string" || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Bad email" }, { status: 400 });
  const id = Buffer.from(email.toLowerCase()).toString("base64url"); // same address saved once
  await writeFile(`subscribers/${id}.json`, JSON.stringify({ email, source: String(source || "").slice(0, 40), at: new Date().toISOString() }), "application/json");
  return NextResponse.json({ ok: true });
}
