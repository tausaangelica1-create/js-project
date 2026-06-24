import Link from "next/link";

export default function CreatePostPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-10 rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.06)] backdrop-blur-sm">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Add Post</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">
                Create a new article
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                Home
              </Link>
              <Link href="/drafts" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                Drafts
              </Link>
              <Link href="/posts" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
                Published
              </Link>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
            Type the title and body of your post. The new entry will be saved as a draft, and you can publish it from the Drafts page.
          </p>
        </div>

        <form action="/api/posts" method="post" className="space-y-6 rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-sm">
          <div>
            <label className="block text-sm font-medium text-slate-700">Title</label>
            <input
              name="title"
              type="text"
              required
              className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              placeholder="Example: Working with Databases in Next.js Using Prisma"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Content</label>
            <textarea
              name="content"
              rows={10}
              required
              className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              placeholder="Type your article content here..."
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Save Draft
          </button>
        </form>
      </div>
    </main>
  );
}
