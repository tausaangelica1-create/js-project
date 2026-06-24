import prisma from "../lib/prisma";
import type { Post } from "../generated/prisma";

export default async function DraftsPage() {
  const drafts: Post[] = await prisma.post.findMany({
    where: { published: false },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-10 rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.06)] backdrop-blur-sm">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Drafts</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">
                Saved Drafts
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                Home
              </a>
              <a href="/posts" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                Published
              </a>
              <a href="/posts/create" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-100">
                Add Post
              </a>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
            Here you can view drafts that you can review, publish, or delete quickly.
          </p>
        </header>

        <section className="grid gap-6">
          {drafts.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/95 p-10 text-center text-slate-600 shadow-sm">
              No drafts yet. Create a new post on the "Add Post" page.
            </div>
          ) : (
            drafts.map((post) => (
              <article key={post.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg sm:p-8">
                <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
                    Draft
                  </span>
                  <span>{new Date(post.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
                </div>
                <div className="mt-5">
                  <h2 className="text-xl font-semibold text-slate-950">{post.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{post.content ?? "No content available."}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <form action={`/api/posts/${post.id}`} method="post" className="flex gap-3">
                    <input type="hidden" name="_action" value="publish" />
                    <button type="submit" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
                      Publish
                    </button>
                  </form>
                  <form action={`/api/posts/${post.id}`} method="post" className="flex gap-3">
                    <input type="hidden" name="_action" value="delete" />
                    <button type="submit" className="rounded-full border border-red-300 bg-red-50 px-5 py-3 text-sm font-medium text-red-700 transition hover:bg-red-100">
                      Delete
                    </button>
                  </form>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
