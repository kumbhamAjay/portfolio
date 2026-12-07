import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/lib/data";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters" },
        { status: 400 }
      );
    }

    const emailServiceId = process.env.EMAILJS_SERVICE_ID;
    const emailTemplateId = process.env.EMAILJS_TEMPLATE_ID;
    const emailPublicKey = process.env.EMAILJS_PUBLIC_KEY;
    const emailPrivateKey = process.env.EMAILJS_PRIVATE_KEY;

    if (emailServiceId && emailTemplateId && emailPublicKey && emailPrivateKey) {
      try {
        const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            service_id: emailServiceId,
            template_id: emailTemplateId,
            user_id: emailPublicKey,
            accessToken: emailPrivateKey,
            template_params: {
              from_name: name,
              from_email: email,
              subject: subject,
              message: message,
              to_email: siteConfig.email,
            },
          }),
        });

        if (!response.ok) {
          console.error("EmailJS error:", await response.text());
        }
      } catch (emailError) {
        console.error("EmailJS error:", emailError);
      }
    }

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
