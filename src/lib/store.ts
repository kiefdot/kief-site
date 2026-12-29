import "server-only";
import { get, put, list, del } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";

// Content lives in a private Vercel Blob store. Without its token (local work) it falls back to ./.data
const blob = !!process.env.BLOB_READ_WRITE_TOKEN;
const local = (name: string) => path.join(process.cwd(), ".data", name);

export async function readFile(name: string): Promise<{ body: Buffer; type: string } | null> {
  if (blob) {
    const r = await get(name, { access: "private", useCache: false });
    if (!r || !r.stream) return null;
    return { body: Buffer.from(await new Response(r.stream).arrayBuffer()), type: r.blob.contentType };
  }
  try { return { body: await fs.readFile(local(name)), type: name.endsWith(".png") ? "image/png" : name.endsWith(".webp") ? "image/webp" : "image/jpeg" }; }
  catch { return null; }
}

export async function writeFile(name: string, body: Buffer | string, contentType: string) {
  if (blob) { await put(name, body, { access: "private", contentType, addRandomSuffix: false, allowOverwrite: true }); return; }
  await fs.mkdir(path.dirname(local(name)), { recursive: true });
  await fs.writeFile(local(name), body);
}

export async function listFiles(prefix: string): Promise<string[]> {
  if (blob) return (await list({ prefix, limit: 1000 })).blobs.map((b) => b.pathname).sort();
  try { return (await fs.readdir(local(prefix))).map((f) => prefix + f).sort(); } catch { return []; }
}

export async function removeFile(name: string) {
  if (blob) await del(name); else await fs.rm(local(name), { force: true });
}

// A missing file gives the built-in content. A failed read must not, or a save would overwrite real content.
export async function readJSON<T>(name: string, fallback: T): Promise<T> {
  const f = await readFile(`content/${name}.json`);
  return f ? (JSON.parse(f.body.toString()) as T) : fallback;
}
export const writeJSON = (name: string, data: unknown) => writeFile(`content/${name}.json`, JSON.stringify(data), "application/json");
