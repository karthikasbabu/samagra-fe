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
      `${process.env.STRAPI_URL}/api/psychometric-requests?filters[order_id][$eq]=${orderId}&populate=jd_file`,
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
    const documentId = record.documentId;

    /* ========= UPDATE + LOCK ========= */
    const updateRes = await fetch(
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

    if (!updateRes.ok) {
      return NextResponse.json({ status: "already processed" });
    }

    /* ========= FETCH JD PDF ========= */
    /* ========= FETCH JD PDF ========= */
let attachments = [];
const jd = record.jd_file?.data;

if (jd?.attributes?.url) {
  const url = jd.attributes.url.startsWith("http")
    ? jd.attributes.url
    : `${process.env.STRAPI_URL}${jd.attributes.url}`;

  const pdfRes = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
    },
  });

  if (!pdfRes.ok) {
    throw new Error("Failed to fetch JD file from Strapi");
  }

  const buffer = Buffer.from(await pdfRes.arrayBuffer());

  attachments.push({
    filename: jd.attributes.name || "JobDescription.pdf",
    content: buffer,
    contentType: jd.attributes.mime || "application/pdf",
  });
}


    /* ========= SEND EMAIL (SAME TEMPLATE) ========= */
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.PSYCHOMETRIC_ADMIN_EMAIL.split(","),
      subject: "New Paid Psychometric Assessment Request",
      html: psychometricHrEmailTemplate({
        jobFunction: record.job_function,
        otherJobFunction: record.other_job_function,
        clientName: record.client_name,
        companyName: record.company_name,
        designation: record.designation,
        location: record.location,
        contactNumber: record.contact_number,
        email: record.email,
        numberOfEmployees: record.number_of_employees,
        candidateEmails: record.candidate_emails,
        jdFileName: jd?.attributes?.name || "JobDescription.pdf",
      }),
      attachments,
    });

    return NextResponse.json({ status: "processed" });

  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
