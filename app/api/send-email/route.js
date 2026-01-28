import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

// 🔐 Verify reCAPTCHA token
async function verifyRecaptcha(token) {
  const res = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
    }
  );

  return res.json();
}

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("CONTACT FORM PAYLOAD:", body);

    const {
      firstName,
      lastName,
      email,
      phone,
      message,
      recaptchaToken,
    } = body;

    // ❌ Missing reCAPTCHA token
    if (!recaptchaToken) {
      return NextResponse.json(
        { error: "Missing reCAPTCHA token" },
        { status: 400 }
      );
    }

    // 🔐 Verify reCAPTCHA with Google
    const recaptchaResult = await verifyRecaptcha(recaptchaToken);

    console.log(
  "RECAPTCHA FULL RESULT:",
  JSON.stringify(recaptchaResult, null, 2)
);

    if (!recaptchaResult.success) {
  return NextResponse.json(
    { error: "Spam detected" },
    { status: 403 }
  );
}

if (recaptchaResult.score < 0.5) {
  return NextResponse.json(
    { error: "Low trust score" },
    { status: 403 }
  );
}

if (
  recaptchaResult.action &&
  recaptchaResult.action !== "contact_form"
) {
  return NextResponse.json(
    { error: "Invalid reCAPTCHA action" },
    { status: 403 }
  );
}


    // ❌ Validate required fields
    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // 1️⃣ Send email to admin
    const { error: adminError } = await resend.emails.send({
      from: "Samagra Contact Form <info@samagralearning.com>",
      to: [
        "info@samagralearning.com",
        "hr@samagralearning.com",
        "sonali@samagralearning.com",
      ],
      subject: `New Contact Form Submission from ${firstName} ${lastName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (adminError) {
      console.error("Admin email error:", adminError);
      return NextResponse.json(
        { error: "Admin email failed" },
        { status: 500 }
      );
    }

    // 2️⃣ Send confirmation email to user
    const { error: userError } = await resend.emails.send({
      from: "Samagra Learning <info@samagralearning.com>",
      to: [email],
      subject: "Thank you for contacting Samagra!",
      html: `
        <h2>Hi ${firstName}!</h2>
        <p>Thank you for reaching out to <strong>Samagra Progressive Learning Solutions Pvt. Ltd.</strong>.</p>
        <p>We’ve received your message and our team will get back to you shortly.</p>
        <p style="margin-top:16px;">Here’s a copy of your message:</p>
        <blockquote style="border-left:4px solid #ccc; padding-left:12px; color:#555;">
          ${message}
        </blockquote>
        <p style="margin-top:16px;">Best regards,<br/>The Samagra Team</p>
      `,
    });

    if (userError) {
      console.error("User email error:", userError);
      return NextResponse.json(
        { error: "User email failed" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);

    return NextResponse.json(
      {
        error: "Email failed",
        debug: err?.message || "Unknown error",
        stack: err?.stack || "",
      },
      { status: 500 }
    );
  }
}
