import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const CDN_URL = process.env.IMAGE_CDN_URL || "http://localhost:4000";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await req.formData();

  const cdnResponse = await fetch(`${CDN_URL}/api/images/upload`, {
    method: "POST",
    body: formData,
  });

  if (!cdnResponse.ok) {
    const err = await cdnResponse.json().catch(() => ({ error: "Upload failed" }));
    return NextResponse.json(err, { status: cdnResponse.status });
  }

  const data = await cdnResponse.json();
  return NextResponse.json(data);
}