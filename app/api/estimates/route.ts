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
        budgetRange: budget || "",
        projectDetails: "",
        pageSource: page || "Estimate Form",
      },
    });

    const response = NextResponse.json({ success: true, id: estimate.id });

    resend.emails.send({
      from: "Media Linkers <onboarding@resend.dev>",
      to: process.env.ADMIN_EMAIL!,
      subject: `New Estimate: ${name} — ${service}`,
      html: `<p><b>Name:</b> ${name}</p><p><b>Email:</b> ${email}</p><p><b>Phone:</b> ${phone}</p><p><b>Service:</b> ${service}</p><p><b>Budget:</b> ${budget}</p><p><b>Page:</b> ${page}</p>`,
    }).catch(console.error);

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}