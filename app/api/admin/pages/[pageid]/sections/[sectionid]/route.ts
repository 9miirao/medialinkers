import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ pageid: string; sectionid: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { sectionid } = await params;
  const body = await req.json();
  const section = await prisma.section.update({ where: { id: parseInt(sectionid) }, data: body });
  return NextResponse.json(section);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ pageid: string; sectionid: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { sectionid } = await params;
  await prisma.section.delete({ where: { id: parseInt(sectionid) } });
  return NextResponse.json({ success: true });
}