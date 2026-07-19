import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ pageid: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { pageid } = await params;
  const { key, label, type, value, order } = await req.json();
  if (!key || !label) return NextResponse.json({ error: "Key and label required" }, { status: 400 });
  const section = await prisma.section.create({
    data: { pageId: parseInt(pageid), key, label, type: type || "text", value: value || "", order: order || 0 },
  });
  return NextResponse.json(section);
}