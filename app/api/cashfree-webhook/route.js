import { NextResponse } from "next/server";
import { Resend } from "resend";
import { psychometricHrEmailTemplate } from "@/lib/emails/psychometricHrEmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    console.log("🚀 CASHFREE WEBHOOK HIT");

    const body = await req.json();

    const isPaymentSuccess =
      body?.event_type === "PAYMENT_SUCCESS" ||
      body?.type === "PAYMENT_SUCCESS_WEBHOOK";

    if (!isPaymentSuccess) {
      console.log("⏭ Webhook ignored");
      return NextResponse.json({ status: "ignored" });
    }

    const orderId =
      body.data?.order?.order_id || body.data?.order_id;

    if (!orderId) {
      return NextResponse.json({ status: "no order id" });
    }

    /* =========================================
       FETCH STRAPI RECORD
    ========================================= */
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

    /* =========================================
       IDEMPOTENCY CHECK
    ========================================= */
    if (record.webhook_processed === true) {
      console.log("🔒 Already processed");
      return NextResponse.json({ status: "already processed" });
    }

    await fetch(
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

    /* =========================================
       FETCH JD FILE (SAFE)
    ========================================= */
    console.log("📎 JD FILE OBJECT:", JSON.stringify(record.jd_file, null, 2));

    const jdData = record.jd_file?.data;

    if (!jdData?.attributes?.url) {
      throw new Error("JD file missing in Strapi record");
    }

    const jdUrl = jdData.attributes.url.startsWith("http")
      ? jdData.attributes.url
      : `${process.env.STRAPI_URL}${jdData.attributes.url}`;

    const jdResponse = await fetch(jdUrl);

    if (!jdResponse.ok) {
      throw new Error(`Failed to fetch JD file: ${jdResponse.status}`);
    }

    const jdBuffer = Buffer.from(await jdResponse.arrayBuffer());

    /* =========================================
       SEND EMAIL (IDENTICAL TO send-email)
    ========================================= */
    console.log("📤 Sending HR email...");

    const emailRes = await resend.emails.send({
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
        jdFileName: jdData.attributes.name,
      }),
      attachments: [
        {
          filename: jdData.attributes.name,
          content: jdBuffer,
        },
      ],
    });

    console.log("📨 RESEND RESPONSE:", emailRes);

    return NextResponse.json({ status: "processed" });

  } catch (err) {
    console.error("❌ Cashfree webhook error:", err);
    return NextResponse.json(
      { error: "failed", message: err.message },
      { status: 500 }
    );
  }
}
