import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const pages = await prisma.page.findMany({
    include: { sections: { orderBy: { order: "asc" } } },
    orderBy: { title: "asc" },
  });
  return NextResponse.json(pages);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { slug, title } = await req.json();
  if (!slug || !title) return NextResponse.json({ error: "Slug and title required" }, { status: 400 });
  const page = await prisma.page.create({ data: { slug, title } });
  return NextResponse.json({ ...page, sections: [] });
}