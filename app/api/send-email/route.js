import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

//const testResend = new Resend(process.env.TEST_RESEND_API_KEY);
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

async function uploadJDToStrapi(file) {
  const fd = new FormData();
  fd.append("files", file);

  const res = await fetch(
    `${process.env.STRAPI_URL}/api/upload`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: fd,
    }
  );

  if (!res.ok) {
    const err = await res.json();
    console.error("Strapi upload failed:", err);
    throw new Error("JD upload failed");
  }

  const uploaded = await res.json();
  return uploaded[0].id; // media ID
}

async function createPsychometricRequest(payload) {
  const res = await fetch(
    `${process.env.STRAPI_URL}/api/psychometric-requests`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({
        data: payload,
      }),
    }
  );

  if (!res.ok) {
    const err = await res.json();
    throw err;
  }

  return res.json();
}


function psychometricHrEmailTemplate({
  jobFunction,
  otherJobFunction,
  clientName,
  companyName,
  designation,
  location,
  contactNumber,
  email,
  numberOfEmployees,
  candidateEmails,
  jdFileName,
  jdFileUrl,
}) {
  const jdLinkHtml = jdFileUrl
    ? `<a href="${jdFileUrl}" target="_blank" style="color:#1a1a5e;font-weight:bold;text-decoration:underline;">Download Job Description (PDF)</a>`
    : (jdFileName ? `<span style="display:inline-block;margin-top:10px;background:#6b7280;color:#fff;padding:10px 14px;border-radius:6px;">${jdFileName}</span>` : "");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>New Psychometric Assessment Request</title>
</head>

<body style="margin:0;padding:0;font-family:Arial,sans-serif;background-color:#f5f5f5;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f5;padding:100px 20px;">
<tr>
<td align="center">

<table width="800" style="max-width:800px;background:#ffffff;">
  
  <!-- Header -->
  <tr>
    <td style="padding:20px;">
      <div style="background:#1a1a5e;border-radius:8px;padding:20px 30px;">
        <h1 style="margin:0;color:#fff;font-size:18px;">New Psychometric Assessment Request</h1>
        <p style="margin:4px 0 0;color:#b8b8d4;font-size:12px;">
          Request details are provided below
        </p>
      </div>
    </td>
  </tr>

  <!-- Job Details -->
  <tr>
    <td style="padding:0 20px 20px;">
      <div style="border:2px solid #1a1a5e;border-radius:8px;padding:20px;">
        <h3 style="margin:0 0 12px;color:#1a1a5e;font-size:14px;border-bottom:1px solid #1a1a5e;">
          Job Details
        </h3>
        <div style="background:#6b7280;color:#fff;padding:15px;border-radius:6px;font-size:14px;">
          ${
            jobFunction === "Others"
              ? `Others – ${otherJobFunction || "Not specified"}`
              : jobFunction
          }
        </div>
      </div>
    </td>
  </tr>

  <!-- Client Details -->
  <tr>
    <td style="padding:0 20px 20px;">
      <div style="border:2px solid #1a1a5e;border-radius:8px;padding:20px;">
        <h3 style="margin:0 0 12px;color:#1a1a5e;font-size:14px;border-bottom:1px solid #1a1a5e;">
          Client Details
        </h3>

        ${[
          ["Client Name", clientName],
          ["Company Name", companyName],
          ["Designation", designation],
          ["Location", location],
          ["Contact Number", contactNumber],
          ["Email", email],
          ["No. of Employees", numberOfEmployees],
        ]
          .map(
            ([label, value]) => `
          <p style="font-size:14px;margin:8px 0;">
            <strong style="display:inline-block;width:160px;">${label}:</strong>
            <span style="color:#666;">${value}</span>
          </p>`
          )
          .join("")}
      </div>
    </td>
  </tr>

  <!-- Candidate Details -->
  <tr>
    <td style="padding:0 20px 20px;">
      <div style="border:2px solid #1a1a5e;border-radius:8px;padding:20px;">
        <h3 style="margin:0 0 12px;color:#1a1a5e;font-size:14px;border-bottom:1px solid #1a1a5e;">
          Candidate Details
        </h3>
        <div style="background:#1a1a5e;color:#ffff;padding:15px;border-radius:6px;font-size:14px;">
         ${candidateEmails
  .map(
    (e) => `
      <div style="margin-bottom:6px;">
        <a href="mailto:${e}" 
           style="color:#ffffff;text-decoration:none;">
          • ${e}
        </a>
      </div>
    `
  )
  .join("")}
        </div>
      </div>
    </td>
  </tr>

  <!-- Job Description (link) -->
  <tr>
    <td style="padding:0 20px 10px;">
      <div style="border:2px dashed #1a1a5e;border-radius:8px;padding:20px;">
        <strong>Job Description</strong><br/>
        <span style="display:inline-block;margin-top:10px;">
          ${jdLinkHtml}
        </span>
      </div>
    </td>
  </tr>

  <!-- Footer -->
  <tr>
    <td style="padding:0 20px 20px;color:#e74c3c;font-size:12px;">
      *Please acknowledge this request within 24 hours
    </td>
  </tr>

</table>

</td>
</tr>
</table>
</body>
</html>
`;
}


async function handlePsychometricEmail(req) {
  const formData = await req.formData();

  // -----------------------------
  // 1️⃣ Extract fields
  // -----------------------------
  const jobFunction = formData.get("job_function");
  const otherJobFunction = formData.get("other_job_function");
  const candidateEmailsRaw = formData.get("candidate_emails");
const candidateEmails = candidateEmailsRaw
  ? JSON.parse(candidateEmailsRaw)
  : [];
  const clientName = formData.get("client_name");
  const companyName = formData.get("company_name");
  const designation = formData.get("designation");
  const location = formData.get("location");
  const contactNumber = formData.get("contact_number");
  const email = formData.get("email");
  const numberOfEmployees = Number(formData.get("number_of_employees"));

  // -----------------------------
  // 2️⃣ JD file (required)
  // -----------------------------
  const jdFile = formData.get("jd_file");
  if (!jdFile) {
    console.error("[Psychometric Email] JD file missing from formData");
    return NextResponse.json({ error: "JD file missing" }, { status: 400 });
  }
  const jdFileName = jdFile.name || "JobDescription.pdf";
  console.log("[Psychometric Email] JD file received:", { name: jdFileName, size: jdFile.size, type: jdFile.type });

  // -----------------------------
  // 3️⃣ Upload JD to Strapi (Media)
  // -----------------------------
  const uploadForm = new FormData();
  uploadForm.append("files", jdFile);

  const uploadRes = await fetch(
    `${process.env.STRAPI_URL}/api/upload`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: uploadForm,
    }
  );

  if (!uploadRes.ok) {
    const err = await uploadRes.text();
    console.error("[Psychometric Email] Strapi upload failed:", uploadRes.status, err);
    throw new Error("JD upload failed: " + err);
  }

  const uploadedFiles = await uploadRes.json();
  const jdMedia = uploadedFiles[0];
  const jdMediaId = jdMedia.id;
  const jdFileUrl = jdMedia.url
    ? (jdMedia.url.startsWith("http") ? jdMedia.url : `${process.env.STRAPI_URL}${jdMedia.url}`)
    : null;

  console.log("[Psychometric Email] Strapi upload OK:", {
    mediaId: jdMediaId,
    url: jdMedia.url,
    fullUrl: jdFileUrl,
    name: jdMedia.name,
  });

  // -----------------------------
  // 4️⃣ Create PsychometricRequest in Strapi
  // -----------------------------
  const createRes = await fetch(
    `${process.env.STRAPI_URL}/api/psychometric-requests`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({
        data: {
          candidate_mode: "single",
          job_function: jobFunction,
          other_job_function: jobFunction === "Others" ? otherJobFunction : null,
          client_name: clientName,
          company_name: companyName,
          designation,
          location,
          contact_number: contactNumber,
          number_of_employees: numberOfEmployees,
          email,
          candidate_emails: candidateEmails,
          request_status: "submitted",
          jd_file: jdMediaId,
        },
      }),
    }
  );

  if (!createRes.ok) {
    const err = await createRes.json();
    console.error("Strapi create error:", err);
    throw new Error("Failed to create psychometric request");
  }

  // -----------------------------
  // 5️⃣ Build PDF attachment and send email
  // -----------------------------
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const adminEmails = process.env.PSYCHOMETRIC_ADMIN_EMAIL;

  if (!fromEmail || !adminEmails) {
    console.error("[Psychometric Email] Missing RESEND_FROM_EMAIL or PSYCHOMETRIC_ADMIN_EMAIL");
    throw new Error("Missing email environment variables");
  }

  const pdfBuffer = Buffer.from(await jdFile.arrayBuffer());
  const attachments = [
    {
      filename: jdFileName,
      content: pdfBuffer.toString("base64"),
      encoding: "base64",
      contentType: "application/pdf",
    },
  ];

  console.log("[Psychometric Email] Sending email with PDF attachment:", {
    to: adminEmails.split(",").map((e) => e.trim()),
    attachmentFilename: jdFileName,
    attachmentSizeBytes: pdfBuffer.length,
    attachmentBase64Length: attachments[0].content.length,
    jdFileUrl: jdFileUrl || "(none)",
  });

  const emailResult = await resend.emails.send({
    from: fromEmail,
    to: adminEmails.split(",").map((e) => e.trim()).filter(Boolean),
    subject: "New Psychometric Assessment Request",
    html: psychometricHrEmailTemplate({
      jobFunction,
      otherJobFunction,
      clientName,
      companyName,
      designation,
      location,
      contactNumber,
      email,
      numberOfEmployees,
      candidateEmails,
      jdFileName,
      jdFileUrl,
    }),
    attachments,
  });

  if (emailResult.error) {
    console.error("[Psychometric Email] Resend error:", emailResult.error);
    throw new Error("Failed to send email: " + emailResult.error.message);
  }

  console.log("[Psychometric Email] Email sent successfully, id:", emailResult.data?.id);
  return NextResponse.json({ success: true });
}



export async function POST(req) {
  try {
    console.log("STRAPI_URL:", process.env.STRAPI_URL);
    console.log(
      "STRAPI_API_TOKEN exists:",
      !!process.env.STRAPI_API_TOKEN
    );

    const contentType = req.headers.get("content-type") || "";

    /* =====================================================
       1️⃣ Psychometric Form (multipart/form-data)
    ====================================================== */
    if (contentType.includes("multipart/form-data")) {
      return handlePsychometricEmail(req);
    }

    /* =====================================================
       2️⃣ Parse JSON Body ONCE
    ====================================================== */
    const body = await req.json();
    console.log("JSON BODY RECEIVED:", body);

    console.log("SEND EMAIL SOURCE:", body.source);
console.log("ORDER EMAIL:", body.company_name);

    /* =====================================================
       3️⃣ PAYMENT WEBHOOK EMAIL TRIGGER
    ====================================================== */
    /**if (body.source === "payment_webhook") {
  console.log("📧 Triggering HR email from payment webhook");

  const {
    job_function,
    other_job_function,
    client_name,
    company_name,
    designation,
    location,
    contact_number,
    email,
    number_of_employees,
    candidate_emails,
    jd_file_buffer,
    jd_file_name,
  } = body;

  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const adminEmails = process.env.PSYCHOMETRIC_ADMIN_EMAIL;

  if (!fromEmail || !adminEmails) {
    throw new Error("Missing email environment variables");
  }

  const attachments = jd_file_buffer
    ? [
        {
          filename: jd_file_name || "JobDescription.pdf",
          content: Buffer.from(jd_file_buffer, "base64"),
        },
      ]
    : [];

  await resend.emails.send({
    from: fromEmail,
    to: adminEmails.split(","),
    subject: "New Paid Psychometric Assessment Request",
    html: psychometricHrEmailTemplate({
      jobFunction: job_function,
      otherJobFunction: other_job_function,
      clientName: client_name,
      companyName: company_name,
      designation,
      location,
      contactNumber: contact_number,
      email,
      numberOfEmployees: number_of_employees,
      candidateEmails: candidate_emails,
      jdFileName: jd_file_name || "Attached Below",
    }),
    attachments,
  });

  console.log("✅ HR email sent after payment (with attachment)");

  return NextResponse.json({ success: true });
}**/

    /* =====================================================
       4️⃣ CONTACT FORM LOGIC (with reCAPTCHA)
    ====================================================== */

    const fromEmail = process.env.RESEND_FROM_EMAIL;
    if (!fromEmail) {
      throw new Error("Missing RESEND_FROM_EMAIL environment variable");
    }

    const {
      firstName,
      lastName,
      email,
      phone,
      message,
      recaptchaToken,
    } = body;

    if (!recaptchaToken) {
      return NextResponse.json(
        { error: "Missing reCAPTCHA token" },
        { status: 400 }
      );
    }

    const recaptchaResult = await verifyRecaptcha(recaptchaToken);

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

    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // 1️⃣ Send admin email
    const { error: adminError } = await resend.emails.send({
      from: fromEmail,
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

    // 2️⃣ Send user confirmation
    const { error: userError } = await resend.emails.send({
      from: fromEmail,
      to: [email],
      subject: "Thank you for contacting Samagra!",
      html: `
        <h2>Hi ${firstName}!</h2>
        <p>Thank you for contacting Samagra.</p>
        <p>We’ve received your message and will respond shortly.</p>
        <blockquote style="border-left:4px solid #ccc;padding-left:12px;">
          ${message}
        </blockquote>
        <p>Best regards,<br/>Samagra Team</p>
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
      },
      { status: 500 }
    );
  }
}
