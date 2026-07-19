import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const CDN_URL = process.env.IMAGE_CDN_URL || "http://localhost:4000";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const formData = await req.formData();

    const cdnResponse = await fetch(`${CDN_URL}/api/images/upload`, {
      method: "POST",
      body: formData,
      // @ts-expect-error - required by Node's fetch when the body is a stream (FormData with files)
      duplex: "half",
    });

    if (!cdnResponse.ok) {
      const err = await cdnResponse.json().catch(() => ({ error: `CDN returned ${cdnResponse.status}` }));
      return NextResponse.json(err, { status: cdnResponse.status });
    }

    const data = await cdnResponse.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Upload proxy error:", err);
    return NextResponse.json(
      { error: "Could not reach the image CDN. Is it running on port 4000?" },
      { status: 502 }
    );
  }
}