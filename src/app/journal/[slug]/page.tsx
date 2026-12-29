import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;
type Props = { params: Promise<{ slug: string }> };
const find = async (slug: string) => (await getPosts()).find((p) => p.slug === slug && p.published);

export async function generateMetadata({ params }: Props) {
  const p = await find((await params).slug);
  return p ? pageMeta(`/journal/${p.slug}`, `${p.title} | Kief.`, p.excerpt) : {};
}

export default async function Article({ params }: Props) {
  const p = await find((await params).slug);
  if (!p) notFound();
  return (
    <article className="article">
      <p className="eyebrow">{p.category}</p>
      <h1>{p.title}</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {p.cover && <img src={p.cover} alt="" />}
      <div className="body">{p.body.split(/\n{2,}/).map((t, i) => <p key={i}>{t}</p>)}</div>
      <Link href="/journal" className="kief-link">All stories <span className="arrow">→</span></Link>
    </article>
  );
}
