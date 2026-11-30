import Link from "next/link";
import { getPortfolio } from "@/lib/api";

export default async function Blog() {
  const { posts } = await getPortfolio();
  return (
    <main>
      <h1>Writing</h1>
      {posts.length === 0 && <p className="muted">No posts yet.</p>}
      {posts.map((p) => (
        <article key={p.slug} className="card">
          <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
          <p>{p.summary}</p>
          <small>{p.date} · {p.readTime}</small>
        </article>
      ))}
    </main>
  );
}
