import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "DevOps notes from production: Kubernetes, CI/CD, AWS, observability.",
  alternates: { canonical: "https://www.vishwasamrutha.online/blog/" },
};

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold text-foreground">Blog</h1>
      <p className="mt-3 text-muted-foreground">DevOps notes from production — Kubernetes, CI/CD, AWS, observability.</p>
      <div className="mt-10 space-y-6">
        {posts.map((post) => (
          <article key={post.slug} className="rounded-2xl border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">{post.date} · {post.tags.join(" · ")}</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              <Link href={`/blog/${post.slug}`} className="hover:text-primary">{post.title}</Link>
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{post.description}</p>
            <Link href={`/blog/${post.slug}`} className="mt-4 inline-block font-medium text-primary">Read →</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
