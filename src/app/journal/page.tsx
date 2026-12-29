import Link from "next/link";
import { getPosts } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;
export const metadata = pageMeta("/journal", "Journal: hemp, craft and our projects | Kief.", "Notes from Kief on hemp, handwoven cloth, the people who make our shirts and what we are working on.");

export default async function Journal() {
  const posts = (await getPosts()).filter((p) => p.published);
  return (
    <>
      <header className="journal-head">
        <p className="eyebrow">Hemp, craft and our projects</p>
        <h1>Journal</h1>
      </header>
      <div className="journal-grid">
        {posts.map((p) => (
          <Link key={p.slug} href={`/journal/${p.slug}`} className="journal-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {p.cover && <img src={p.cover} alt="" loading="lazy" />}
            <span className="eyebrow">{p.category}</span>
            <h2>{p.title}</h2>
            <p>{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
