"use client";

import Link from "next/link";

interface PostCardProps {
  title: string;
  content: string;
  published: boolean;
  href?: string;
  id?: string;
}

export default function PostCard({ title, content, published, href, id }: PostCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg sm:p-8">
      <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
          {published ? "Published" : "Draft"}
        </span>
        <span>{published ? "" : "Draft saved"}</span>
      </div>
      <div className="mt-5">
        {href ? (
          <Link href={href} className="text-xl font-semibold text-slate-950 transition hover:text-slate-700">
            {title}
          </Link>
        ) : (
          <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
        )}
        <p className="mt-3 text-sm leading-7 text-slate-600">{content}</p>
      </div>
      {id ? (
        <div className="mt-6 flex flex-wrap gap-3">
          <form action={`/api/posts/${id}`} method="post" className="flex">
            <input type="hidden" name="_action" value="delete" />
            <button
              type="submit"
              className="rounded-full border border-red-300 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
            >
              Delete
            </button>
          </form>
        </div>
      ) : null}
    </article>
  );
}
