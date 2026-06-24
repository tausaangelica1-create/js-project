import { notFound } from "next/navigation";
import prisma from "../../lib/prisma";
import type { Post } from "../../generated/prisma";

interface PostPageProps {
  params: {
    id: string;
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const post: Post | null = await prisma.post.findUnique({
    where: { id: params.id },
  });

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-10 rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.06)] backdrop-blur-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{post.published ? "Published" : "Draft"}</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">{post.title}</h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                Home
              </a>
              <a href="/drafts" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                Drafts
              </a>
              <a href="/posts" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
                Published
              </a>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">{post.content ?? "No content available."}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {!post.published ? (
              <form action={`/api/posts/${post.id}`} method="post" className="flex gap-3">
                <input type="hidden" name="_action" value="publish" />
                <button type="submit" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
                  Publish
                </button>
              </form>
            ) : null}
            <form action={`/api/posts/${post.id}`} method="post" className="flex gap-3">
              <input type="hidden" name="_action" value="delete" />
              <button type="submit" className="rounded-full border border-red-300 bg-red-50 px-5 py-3 text-sm font-medium text-red-700 transition hover:bg-red-100">
                Delete
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
