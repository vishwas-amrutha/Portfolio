import type { Metadata } from "next";
import Link from "next/link";
import { post } from "@/data/blog";
import { Markdown } from "@/components/Markdown";

const url = "https://www.vishwasamrutha.online/blog/kubernetes-dns-ndots/";

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  alternates: { canonical: url },
  openGraph: { type: "article", title: post.title, description: post.description, url, publishedTime: post.date, authors: ["Vishwas Amrutha"] },
};

export default function PostPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link href="/blog" className="font-medium text-primary">← Blog</Link>
      <h1 className="mt-6 text-4xl font-bold leading-tight text-foreground">{post.title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">Vishwas Amrutha · {post.date} · {post.tags.join(" · ")}</p>
      <div className="mt-8">
        <Markdown content={post.content} />
      </div>
    </article>
  );
}
