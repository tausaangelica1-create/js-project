import Link from "next/link";
import prisma from "./lib/prisma";
import PostCard from "./components/PostCard";
import type { Post } from "./generated/prisma";

export default async function Home() {
  const posts: Post[] = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-10 rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.06)] backdrop-blur-sm">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Posts App</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">
                A simple blog experience built with Next.js and Prisma.
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/posts" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                View Posts
              </Link>
              <Link href="/drafts" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                View Drafts
              </Link>
              <Link href="/posts/create" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-100">
                Add Post
              </Link>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
            Create new posts, save them as drafts, and publish them easily. This app offers a clean and elegant layout for content management.
          </p>
        </header>

        <section className="grid gap-6">
          {posts.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/95 p-10 text-center text-slate-600 shadow-sm">
              No published posts found. Go to "Add Post" to create your first article.
            </div>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post.id}
                title={post.title}
                content={post.content ?? "No content available"}
                published={post.published}
                href={`/posts/${post.id}`}
              />
            ))
          )}
        </section>
      </div>
    </main>
  );
}
