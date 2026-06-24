import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

type PostRouteContext = {
  params: { id: string } | Promise<{ id: string }>;
};

export async function POST(request: Request, context: PostRouteContext) {
  const params = await context.params;
  const formData = await request.formData();
  const action = formData.get("_action")?.toString();
  const id = params.id;

  if (!id) {
    return NextResponse.json({ error: "ID is required." }, { status: 400 });
  }

  if (action === "publish") {
    await prisma.post.update({
      where: { id },
      data: { published: true },
    });
    return NextResponse.redirect(new URL("/posts", request.url));
  }

  if (action === "delete") {
    await prisma.post.delete({ where: { id } });
    return NextResponse.redirect(new URL("/posts", request.url));
  }

  return NextResponse.json({ error: "Invalid action." }, { status: 400 });
}
