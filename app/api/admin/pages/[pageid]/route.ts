import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ pageid: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { pageid } = await params;
  const { title } = await req.json();
  const page = await prisma.page.update({ where: { id: parseInt(pageid) }, data: { title } });
  return NextResponse.json(page);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ pageid: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { pageid } = await params;
  await prisma.page.delete({ where: { id: parseInt(pageid) } });
  return NextResponse.json({ success: true });
}