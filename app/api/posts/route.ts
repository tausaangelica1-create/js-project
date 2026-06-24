import { NextResponse } from "next/server";
import prisma from "../../lib/prisma";

export async function POST(request: Request) {
  const formData = await request.formData();
  const title = formData.get("title")?.toString().trim();
  const content = formData.get("content")?.toString().trim();

  if (!title || !content) {
    return NextResponse.json({ error: "Title at content ay required." }, { status: 400 });
  }

  await prisma.post.create({
    data: {
      title,
      content,
      published: false,
    },
  });

  return NextResponse.redirect(new URL("/drafts", request.url));
}
