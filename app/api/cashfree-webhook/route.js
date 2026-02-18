import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("🔥 FULL CASHFREE WEBHOOK:", body);

    // ✅ Accept both Cashfree webhook formats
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
       1️⃣ FETCH STRAPI RECORD
    ====================================================== */

    const findResponse = await fetch(
      `${process.env.STRAPI_URL}/api/psychometric-requests?filters[order_id][$eq]=${orderId}&populate=*`,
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
       2️⃣ HARD STOP — ALREADY PROCESSED
       (prevents duplicate emails)
    ====================================================== */

    if (record.webhook_processed === true) {
      console.log("⚠️ Webhook already processed. Skipping.");
      return NextResponse.json({ status: "already processed" });
    }

    /* =====================================================
       3️⃣ UPDATE + LOCK (CRITICAL STEP)
       This MUST happen BEFORE sending email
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
            webhook_processed: true, // 🔐 IDPOTENCY LOCK
          },
        }),
      }
    );

    if (!updateResponse.ok) {
      console.error("❌ Update failed");
      return NextResponse.json({ status: "update failed" });
    }

    console.log("🎉 Payment marked as PAID + LOCKED");

    /* =====================================================
       4️⃣ SEND HR EMAIL (ONCE)
    ====================================================== */

    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/send-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "payment_webhook",
        job_function: record.job_function,
        other_job_function: record.other_job_function,
        client_name: record.client_name,
        company_name: record.company_name,
        designation: record.designation,
        location: record.location,
        contact_number: record.contact_number,
        email: record.email,
        number_of_employees: record.number_of_employees,
        candidate_emails: record.candidate_emails,
      }),
    });

    console.log("✅ HR email sent exactly once");

    return NextResponse.json({ status: "processed" });

  } catch (error) {
    console.error("❌ Webhook Error:", error);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
