import { notFound } from "next/navigation";
import { getPortfolio } from "@/lib/api";

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await getPortfolio()).posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <main>
      <h1>{post.title}</h1>
      <small>{post.date} · {post.readTime}</small>
      {/* content is plain text/paragraphs; swap for a markdown renderer (react-markdown) if you store markdown */}
      {post.content.split("\n\n").map((para, i) => <p key={i}>{para}</p>)}
    </main>
  );
}
