import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, company, service, budget, message, source } = body;

    if (!firstName || !email || !service) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Save to database
    const lead = await prisma.lead.create({
      data: {
        firstName,
        lastName: lastName || "",
        email,
        phone: phone || "",
        company: company || "",
        service,
        budget: budget || "",
        message: message || "",
        source: source || "Contact Page",
      },
    });

    // Send email notification
    await resend.emails.send({
      from: "Media Linkers <onboarding@resend.dev>",
      to: process.env.ADMIN_EMAIL!,
      subject: `New Lead: ${firstName} — ${service}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #16171b;">New Lead Received</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Name</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${firstName} ${lastName || ""}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Email</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${email}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Phone</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${phone || "Not provided"}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Company</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${company || "Not provided"}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Service</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${service}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Budget</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${budget || "Not specified"}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: 600;">Source</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${source || "Contact Page"}</td></tr>
            <tr><td style="padding: 8px; font-weight: 600; vertical-align: top;">Message</td><td style="padding: 8px;">${message || "No message provided"}</td></tr>
          </table>
          <p style="margin-top: 24px; color: #6c707a; font-size: 0.85rem;">Received at ${new Date().toLocaleString()}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, id: lead.id });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}