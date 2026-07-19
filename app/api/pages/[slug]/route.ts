import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await prisma.page.findUnique({
    where: { slug },
    include: { sections: true },
  });
  if (!page) return NextResponse.json({ sections: {} });
  const map: Record<string, string> = {};
  page.sections.forEach(s => { map[s.key] = s.value; });
  return NextResponse.json({ title: page.title, sections: map });
}