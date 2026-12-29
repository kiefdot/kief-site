"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin, signIn, signOut } from "@/lib/auth";
import { getPosts, getProducts, getSettings } from "@/lib/content";
import { writeJSON, removeFile } from "@/lib/store";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
async function guard() { if (!(await isAdmin())) redirect("/admin"); }
function done(tab: string): never { revalidatePath("/", "layout"); redirect(`/admin?tab=${tab}&saved=1`); }

export async function login(f: FormData) { redirect((await signIn(s(f, "password"))) ? "/admin" : "/admin?wrong=1"); }
export async function logout() { await signOut(); redirect("/admin"); }

export async function saveProduct(f: FormData) {
  await guard();
  const all = await getProducts();
  const id = s(f, "id") || `${slugify(s(f, "name")) || "product"}-${Date.now().toString(36)}`;
  const p = { id, name: s(f, "name"), description: s(f, "description"), price: s(f, "price"), sizes: s(f, "sizes"), count: s(f, "count"), image: s(f, "image"), visible: f.get("visible") === "on", ready: f.get("ready") === "on" };
  const i = all.findIndex((x) => x.id === id);
  if (i < 0) all.push(p); else all[i] = p;
  await writeJSON("products", all);
  done("products");
}
export async function deleteProduct(f: FormData) {
  await guard();
  await writeJSON("products", (await getProducts()).filter((x) => x.id !== s(f, "id")));
  done("products");
}

export async function savePost(f: FormData) {
  await guard();
  const all = await getPosts();
  const old = s(f, "old");
  let slug = old || slugify(s(f, "title")) || "post";
  if (!old && all.some((x) => x.slug === slug)) slug += `-${Date.now().toString(36)}`;
  const p = { slug, title: s(f, "title"), category: s(f, "category"), excerpt: s(f, "excerpt"), body: s(f, "body").replace(/\r/g, ""), cover: s(f, "cover"), photoNeeded: s(f, "photoNeeded"), published: f.get("published") === "on" };
  const i = all.findIndex((x) => x.slug === old);
  if (i < 0) all.unshift(p); else all[i] = p;
  await writeJSON("posts", all);
  done("journal");
}
export async function deletePost(f: FormData) {
  await guard();
  await writeJSON("posts", (await getPosts()).filter((x) => x.slug !== s(f, "old")));
  done("journal");
}

export async function saveSettings(f: FormData) {
  await guard();
  await writeJSON("settings", { ...(await getSettings()), announcement: s(f, "announcement"), popupOn: f.get("popupOn") === "on", popupTitle: s(f, "popupTitle"), popupText: s(f, "popupText"), popupCode: s(f, "popupCode"), storeNote: s(f, "storeNote") });
  done("text");
}

export async function deletePicture(f: FormData) {
  await guard();
  const name = s(f, "name");
  if (/^media\/[\w.-]+$/.test(name)) await removeFile(name);
  done("pictures");
}
