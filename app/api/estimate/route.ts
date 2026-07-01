import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, service, budget, page } = body;

    if (!name || !email || !service) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const estimate = await prisma.projectEstimate.create({
      data: {
        name,
        email,
        phone: phone || "",
        service,
        budget: budget || "",
        page: page || "Project Estimate Form",
      },
    });

    // Return success immediately
    const response = NextResponse.json({ success: true, id: estimate.id });

    // Email in background
    resend.emails.send({
      from: "Media Linkers <onboarding@resend.dev>",
      to: process.env.ADMIN_EMAIL!,
      subject: `New Estimate Request: ${name} — ${service}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #16171b;">New Project Estimate Request</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Name</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${name}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Email</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${email}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Phone</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${phone || "Not provided"}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Service</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${service}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Budget</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${budget || "Not specified"}</td></tr>
            <tr><td style="padding: 8px; font-weight: 600;">Page Source</td><td style="padding: 8px;">${page}</td></tr>
          </table>
          <p style="margin-top: 24px; color: #6c707a; font-size: 0.85rem;">Received at ${new Date().toLocaleString()}</p>
        </div>
      `,
    }).catch(err => console.error("Email send failed:", err));

    return response;

  } catch (error) {
    console.error("Estimate form error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}