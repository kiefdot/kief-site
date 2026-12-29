import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin, hasPassword } from "@/lib/auth";
import { getPosts, getProducts, getSettings, type Post, type Product } from "@/lib/content";
import { listFiles, readFile } from "@/lib/store";
import Uploader from "./Uploader";
import { login, logout, saveProduct, deleteProduct, savePost, deletePost, saveSettings, deletePicture } from "./actions";
import "./admin.css";

export const metadata: Metadata = { title: "Admin | Kief.", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const TABS = ["products", "journal", "pictures", "text", "subscribers"] as const;
const url = (n: string) => `/${n}`;

function Field({ label, name, value = "", area }: { label: string; name: string; value?: string; area?: number }) {
  return <label>{label}{area ? <textarea name={name} defaultValue={value} rows={area} /> : <input name={name} defaultValue={value} />}</label>;
}
function Picture({ name, value, all }: { name: string; value: string; all: string[] }) {
  return <label>Picture<select name={name} defaultValue={value}><option value="">None</option>{all.map((p) => <option key={p} value={url(p)}>{p.slice(6)}</option>)}</select></label>;
}
function ProductForm({ p, pics }: { p?: Product; pics: string[] }) {
  return (
    <details>
      <summary>{p ? `${p.name} · ${p.count}${p.visible ? "" : " · hidden"}` : "+ New product"}</summary>
      <form action={saveProduct}>
        <input type="hidden" name="id" value={p?.id || ""} />
        <Field label="Name" name="name" value={p?.name} />
        <Field label="Description" name="description" value={p?.description} area={3} />
        <Field label="Price (leave empty to hide)" name="price" value={p?.price} />
        <Field label="Sizes, for example S, M, L" name="sizes" value={p?.sizes} />
        <Field label="Pieces sold, for example 0/5" name="count" value={p?.count} />
        <Picture name="image" value={p?.image || ""} all={pics} />
        <label className="check"><input type="checkbox" name="visible" defaultChecked={p?.visible ?? true} /> Show in the store</label>
        <label className="check"><input type="checkbox" name="ready" defaultChecked={p?.ready} /> Ready to ship</label>
        <button>Save</button>
      </form>
      {p && <form action={deleteProduct}><input type="hidden" name="id" value={p.id} /><label className="check"><input type="checkbox" required /> Yes, delete</label><button className="danger">Delete</button></form>}
    </details>
  );
}
function PostForm({ p, pics }: { p?: Post; pics: string[] }) {
  return (
    <details>
      <summary>{p ? `${p.title}${p.published ? "" : " · draft"}` : "+ New post"}</summary>
      <form action={savePost}>
        <input type="hidden" name="old" value={p?.slug || ""} />
        <Field label="Title" name="title" value={p?.title} />
        <Field label="Section, for example Craft" name="category" value={p?.category} />
        <Field label="Short summary" name="excerpt" value={p?.excerpt} area={2} />
        <Field label="Story (leave a blank line between paragraphs)" name="body" value={p?.body} area={14} />
        <Picture name="cover" value={p?.cover || ""} all={pics} />
        <Field label="Note to yourself: photo needed" name="photoNeeded" value={p?.photoNeeded} />
        <label className="check"><input type="checkbox" name="published" defaultChecked={p?.published ?? false} /> Published</label>
        <button>Save</button>
      </form>
      {p && <form action={deletePost}><input type="hidden" name="old" value={p.slug} /><label className="check"><input type="checkbox" required /> Yes, delete</label><button className="danger">Delete</button></form>}
    </details>
  );
}

export default async function Admin({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const q = await searchParams;
  if (!(await isAdmin())) {
    return (
      <div className="admin narrow">
        <h1>Kief admin</h1>
        {hasPassword() ? (
          <form action={login}><label>Password<input type="password" name="password" required autoComplete="current-password" /></label>{q.wrong && <p role="alert">That password is not right.</p>}<button>Sign in</button></form>
        ) : (
          <p>No password is set yet. In Vercel, open the project, then Settings, Environment Variables. Add <b>ADMIN_PASSWORD</b> with at least 10 characters, then redeploy.</p>
        )}
      </div>
    );
  }
  const tab = TABS.find((t) => t === q.tab) || "products";
  const pics = tab === "text" || tab === "subscribers" ? [] : await listFiles("media/");
  return (
    <div className="admin">
      <header><h1>Kief admin</h1><form action={logout}><button>Sign out</button></form></header>
      <nav>{TABS.map((t) => <Link key={t} href={`/admin?tab=${t}`} aria-current={t === tab ? "page" : undefined}>{t}</Link>)}</nav>
      {q.saved && <p role="status" className="ok">Saved.</p>}
      {tab === "products" && <><ProductForm pics={pics} />{(await getProducts()).map((p) => <ProductForm key={p.id} p={p} pics={pics} />)}</>}
      {tab === "journal" && <><PostForm pics={pics} />{(await getPosts()).map((p) => <PostForm key={p.slug} p={p} pics={pics} />)}</>}
      {tab === "pictures" && (
        <>
          <Uploader />
          <ul className="pics">{pics.map((p) => (
            <li key={p}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url(p)} alt={p.slice(6)} loading="lazy" />
              <form action={deletePicture}><input type="hidden" name="name" value={p} /><label className="check"><input type="checkbox" required /> Yes</label><button className="danger">Delete</button></form>
            </li>))}
          </ul>
        </>
      )}
      {tab === "text" && await (async () => { const s = await getSettings(); return (
        <form action={saveSettings}>
          <Field label="Announcement line at the top of every page (empty hides it)" name="announcement" value={s.announcement} />
          <Field label="Store note above the sign-up" name="storeNote" value={s.storeNote} />
          <label className="check"><input type="checkbox" name="popupOn" defaultChecked={s.popupOn} /> Show the sign-up pop-up</label>
          <Field label="Pop-up heading" name="popupTitle" value={s.popupTitle} />
          <Field label="Pop-up text" name="popupText" value={s.popupText} area={2} />
          <Field label="Discount code shown after sign-up" name="popupCode" value={s.popupCode} />
          <button>Save</button>
        </form>); })()}
      {tab === "subscribers" && await (async () => {
        const names = await listFiles("subscribers/");
        const rows = (await Promise.all(names.map(async (n) => { const f = await readFile(n); return f ? JSON.parse(f.body.toString()) : null; }))).filter(Boolean);
        return <><p>{rows.length} sign-ups</p><table><tbody>{rows.map((r) => <tr key={r.email}><td>{r.email}</td><td>{r.source}</td></tr>)}</tbody></table></>;
      })()}
    </div>
  );
}
