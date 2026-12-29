import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { writeFile } from "@/lib/store";

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (!(await isAdmin()) || (origin && new URL(origin).host !== req.headers.get("host"))) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const file = (await req.formData()).get("file");
  if (!(file instanceof File) || file.size > 4_000_000) return NextResponse.json({ error: "Bad file" }, { status: 400 });
  const body = Buffer.from(await file.arrayBuffer());
  if (body[0] !== 0xff || body[1] !== 0xd8) return NextResponse.json({ error: "Not a JPEG" }, { status: 400 });
  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "photo";
  await writeFile(`media/${base}-${Date.now().toString(36)}.jpg`, body, "image/jpeg");
  return NextResponse.json({ ok: true });
}
