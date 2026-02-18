import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("🔥 FULL CASHFREE WEBHOOK:", body);

    /* =====================================================
       0️⃣ ACCEPT ONLY PAYMENT SUCCESS EVENTS
    ====================================================== */
    if (
      body.type !== "PAYMENT_SUCCESS_WEBHOOK" &&
      body.event_type !== "PAYMENT_SUCCESS"
    ) {
      return NextResponse.json({ status: "ignored" });
    }

    const orderId =
      body.data?.order?.order_id || body.data?.order_id;

    if (!orderId) {
      return NextResponse.json({ status: "no order id" });
    }

    /* =====================================================
       1️⃣ FETCH STRAPI RECORD (WITH JD FILE)
    ====================================================== */
    const findResponse = await fetch(
      `${process.env.STRAPI_URL}/api/psychometric-requests?filters[order_id][$eq]=${orderId}&populate=jd_file`,
      {
        headers: {
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
      }
    );

    const findData = await findResponse.json();

    if (!findData.data?.length) {
      return NextResponse.json({ status: "record not found" });
    }

    const record = findData.data[0];
    const documentId = record.documentId;

    /* =====================================================
       2️⃣ UPDATE + HARD LOCK (IDEMPOTENT)
    ====================================================== */
    const updateResponse = await fetch(
      `${process.env.STRAPI_URL}/api/psychometric-requests/${documentId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
        body: JSON.stringify({
          data: {
            payment_status: "paid",
            request_status: "submitted",
            webhook_processed: true,
          },
        }),
      }
    );

    // ❗ If update fails → do NOT send email
    if (!updateResponse.ok) {
      console.log("⚠️ Webhook already processed. Skipping email.");
      return NextResponse.json({ status: "already processed" });
    }

    console.log("🔐 Payment locked. Preparing HR email…");

    /* =====================================================
       3️⃣ FETCH JD PDF FROM STRAPI
    ====================================================== */
    let attachments = [];

    const jdFile = record.jd_file?.data;
    if (jdFile?.attributes?.url) {
      const jdUrl = jdFile.attributes.url.startsWith("http")
        ? jdFile.attributes.url
        : `${process.env.STRAPI_URL}${jdFile.attributes.url}`;

      const pdfRes = await fetch(jdUrl);
      const pdfBuffer = Buffer.from(await pdfRes.arrayBuffer());

      attachments.push({
        filename: jdFile.attributes.name || "JobDescription.pdf",
        content: pdfBuffer,
      });
    }

    /* =====================================================
       4️⃣ SEND HR EMAIL (ONCE, WITH PDF)
    ====================================================== */
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const adminEmails = process.env.PSYCHOMETRIC_ADMIN_EMAIL;

    if (!fromEmail || !adminEmails) {
      throw new Error("Missing email environment variables");
    }

    await resend.emails.send({
      from: fromEmail,
      to: adminEmails.split(","),
      subject: "New Paid Psychometric Assessment Request",
      html: `
        <h2>New Psychometric Assessment (Payment Confirmed)</h2>

        <h3>Job Details</h3>
        <p><strong>Job Function:</strong> ${record.job_function}</p>
        ${
          record.other_job_function
            ? `<p><strong>Other Job Function:</strong> ${record.other_job_function}</p>`
            : ""
        }

        <h3>Client Details</h3>
        <p><strong>Client Name:</strong> ${record.client_name}</p>
        <p><strong>Company Name:</strong> ${record.company_name}</p>
        <p><strong>Designation:</strong> ${record.designation}</p>
        <p><strong>Location:</strong> ${record.location}</p>
        <p><strong>Contact Number:</strong> ${record.contact_number}</p>
        <p><strong>Email:</strong> ${record.email}</p>
        <p><strong>No. of Employees:</strong> ${record.number_of_employees}</p>

        <h3>Candidate Emails</h3>
        <ul>
          ${record.candidate_emails
            .map((e) => `<li>${e}</li>`)
            .join("")}
        </ul>

        <p style="margin-top:20px;color:#e74c3c;font-size:12px;">
          *Please acknowledge this request within 24 hours.
        </p>
      `,
      attachments,
    });

    console.log("✅ HR email sent ONCE with JD PDF");

    return NextResponse.json({ status: "processed" });

  } catch (error) {
    console.error("❌ Cashfree Webhook Error:", error);
    return NextResponse.json(
      { error: "failed", message: error.message },
      { status: 500 }
    );
  }
}
