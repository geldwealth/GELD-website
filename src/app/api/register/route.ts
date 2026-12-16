import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { isValidEmail, isValidName, isValidPhone } from "../../lib/contactValidation";
import { CONTACT_EMAIL } from "../../lib/submitContactForm";

// Webinar seat registrations from lp.geldwealth.com.
// Same request shape as the previous landing page: {name, email, phone, interestedTopic}.

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: { name?: string; email?: string; phone?: string; interestedTopic?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const topic = (body.interestedTopic || "Weekly webinar").trim().slice(0, 200);

  const fieldErrors: Record<string, string> = {};
  if (!isValidName(name)) fieldErrors.name = "Please enter your full name.";
  if (!isValidEmail(email)) fieldErrors.email = "Please enter a valid email address.";
  if (!isValidPhone(phone)) fieldErrors.phone = "Please enter a 10 digit mobile number.";
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: Object.values(fieldErrors)[0], fieldErrors },
      { status: 400 }
    );
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_PASSWORD;
  const host = request.headers.get("x-geld-source") || request.headers.get("host") || "lp.geldwealth.com";

  if (!smtpHost || !smtpUser || !smtpPassword) {
    // The lp.geldwealth.com app has no email login of its own: hand the
    // registration to the main site, which sends the email.
    if (request.headers.get("x-geld-forwarded") !== "1") {
      try {
        const res = await fetch("https://www.geldwealth.com/api/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-geld-forwarded": "1",
            "x-geld-source": host,
          },
          body: JSON.stringify({ name, email, phone, interestedTopic: topic }),
          cache: "no-store",
        });
        const data = await res.json().catch(() => ({}));
        return NextResponse.json(data, { status: res.status });
      } catch (error) {
        console.error("Failed to forward webinar registration:", error);
        return NextResponse.json({ error: "Failed to send. Please try again." }, { status: 502 });
      }
    }
    console.error("Webinar registration misconfigured: missing SMTP environment variables.");
    return NextResponse.json(
      { error: "Registration is temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }

  const recipient = process.env.CONTACT_EMAIL?.trim() || CONTACT_EMAIL;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: { user: smtpUser, pass: smtpPassword },
    });

    await transporter.sendMail({
      from: { name: `${name} via GELD Webinar`, address: smtpUser },
      to: recipient,
      replyTo: { name, address: email },
      envelope: { from: smtpUser, to: recipient },
      subject: `Webinar seat registration from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone Number: ${phone}`,
        `Interested in: ${topic}`,
        `Source: ${host}`,
      ].join("\n"),
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone Number:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Interested in:</strong> ${escapeHtml(topic)}</p>
        <p><strong>Source:</strong> ${escapeHtml(host)}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send webinar registration email:", error);
    return NextResponse.json({ error: "Failed to send. Please try again." }, { status: 500 });
  }
}
