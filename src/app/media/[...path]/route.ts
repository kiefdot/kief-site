import { readFile } from "@/lib/store";

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const name = (await params).path.join("/");
  if (!/^[\w.-]+\.(jpg|png|webp)$/.test(name)) return new Response("Not found", { status: 404 });
  const f = await readFile(`media/${name}`);
  if (!f) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(f.body), { headers: { "Content-Type": f.type, "Cache-Control": "public, max-age=31536000, immutable" } });
}
