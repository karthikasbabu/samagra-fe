import { NextResponse } from "next/server";
import { Resend } from "resend";
import { psychometricHrEmailTemplate } from "@/lib/emails/psychometricHrEmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();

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

    /* ========= FETCH STRAPI RECORD ========= */
    const findRes = await fetch(
      `${process.env.STRAPI_URL}/api/psychometric-requests?filters[order_id][$eq]=${orderId}&populate=*`,
      {
        headers: {
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
      }
    );

    const findData = await findRes.json();
    if (!findData.data?.length) {
      return NextResponse.json({ status: "record not found" });
    }

    const record = findData.data[0];
    // Strapi v4 usually returns { id, attributes }, while v5 can return documentId.
    const recordId = record?.id ?? record?.documentId;
    const attrs = record?.attributes ?? record;

    if (!recordId) {
      console.error("Webhook: missing record id/documentId", record);
      return NextResponse.json({ status: "invalid record" }, { status: 500 });
    }

    /* ========= UPDATE + LOCK ========= */
    // If Strapi record already marked as processed, avoid duplicate emails.
    if (attrs?.webhook_processed) {
      return NextResponse.json({ status: "already processed" });
    }

    const updatePayload = {
      data: {
        payment_status: "paid",
        request_status: "submitted",
        webhook_processed: true,
      },
    };

    const updateRes = await fetch(
  `${process.env.STRAPI_URL}/api/psychometric-requests/${recordId}`,
  {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
    },
    body: JSON.stringify(updatePayload),
  }
);

// 🚨 If update fails, DO NOT send email
if (!updateRes.ok) {
  console.log("Webhook already processed — skipping email");
  return NextResponse.json({ status: "already processed" });
}


    
   /* ========= FETCH JD PDF (ATTACHMENT – FINAL) ========= */

/* ========= FETCH JD PDF (Strapi v5) ========= */

let attachments = [];
const jdData = attrs?.jd_file;

if (!jdData?.url) {
  console.error("❌ JD relation missing or URL missing");
} else {
  const url = jdData.url.startsWith("http")
    ? jdData.url
    : `${process.env.STRAPI_URL}${jdData.url}`;

  console.log("📎 Fetching JD from:", url);

  const pdfRes = await fetch(url);
  if (!pdfRes.ok) {
    throw new Error("Failed to fetch JD file");
  }

  const buffer = Buffer.from(await pdfRes.arrayBuffer());

  console.log("✅ JD SIZE:", buffer.length);
  console.log("✅ JD HEADER:", buffer.slice(0, 5).toString()); // should be %PDF-

  attachments.push({
    filename: jdData.name || "JobDescription.pdf",
    content: buffer.toString("base64"),
    encoding: "base64",
    contentType: jdData.mime || "application/pdf",
  });
}




    /* ========= SEND EMAIL (JD ATTACHED) ========= */
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const adminEmails = process.env.PSYCHOMETRIC_ADMIN_EMAIL;
    if (!fromEmail || !adminEmails) {
      throw new Error("Missing RESEND_FROM_EMAIL or PSYCHOMETRIC_ADMIN_EMAIL");
    }

  await resend.emails.send({
  from: fromEmail,
  to: adminEmails.split(",").map((e) => e.trim()).filter(Boolean),
  subject: "New Paid Psychometric Assessment Request",
  html: psychometricHrEmailTemplate({
    jobFunction: attrs?.job_function,
    otherJobFunction: attrs?.other_job_function,
    clientName: attrs?.client_name,
    companyName: attrs?.company_name,
    designation: attrs?.designation,
    location: attrs?.location,
    contactNumber: attrs?.contact_number,
    email: attrs?.email,
    numberOfEmployees: attrs?.number_of_employees,
    candidateEmails: attrs?.candidate_emails || [],
    jdFileName: jdData?.name || "JobDescription.pdf",
  }),
  attachments,
});



    return NextResponse.json({ status: "processed" });

  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
