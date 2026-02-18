import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("🔥 FULL CASHFREE WEBHOOK:", body);

    // Support both old & new formats safely
    if (
      body.type === "PAYMENT_SUCCESS_WEBHOOK" ||
      body.event_type === "PAYMENT_SUCCESS"
    ) {
      const orderId =
        body.data?.order?.order_id || body.data?.order_id;

      if (!orderId) {
        return NextResponse.json({ status: "no order id" });
      }

      /* ===================================================
         1️⃣ Fetch Strapi Record
      =================================================== */

      const findResponse = await fetch(
        `${process.env.STRAPI_URL}/api/psychometric-requests?filters[order_id][$eq]=${orderId}&populate=*`,
        {
          headers: {
            Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
          },
        }
      );

      const findData = await findResponse.json();

      if (!findData.data || findData.data.length === 0) {
        console.log("⚠️ No matching Strapi record found");
        return NextResponse.json({ status: "record not found" });
      }

      const record = findData.data[0];
      const documentId = record.documentId;
      const originalPaymentStatus = record.payment_status; // 🔥 IMPORTANT

      const details = record;
      const jdFile = record.jd_file;

      let jdBuffer = null;
      let jdFileName = null;

      if (jdFile && jdFile.url) {
        const fileUrl =
          jdFile.url.startsWith("http")
            ? jdFile.url
            : `${process.env.STRAPI_URL}${jdFile.url}`;

        const fileRes = await fetch(fileUrl);
        jdBuffer = Buffer.from(await fileRes.arrayBuffer());
        jdFileName = jdFile.name || "JobDescription.pdf";
      }

      /* ===================================================
         2️⃣ UPDATE PAYMENT STATUS (Always Attempt)
      =================================================== */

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
            },
          }),
        }
      );

      if (!updateResponse.ok) {
        console.error("❌ Update failed");
        return NextResponse.json({ status: "update failed" });
      }

      console.log("🎉 Payment marked as PAID");

      /* ===================================================
         3️⃣ SEND EMAIL ONLY IF IT WAS PENDING BEFORE
      =================================================== */

      if (originalPaymentStatus !== "pending") {
        console.log("⚠️ Already processed earlier. Skipping email.");
        return NextResponse.json({ status: "already processed" });
      }

      console.log("📧 Sending email (first valid webhook)");

      await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "payment_webhook",
          job_function: details.job_function,
          other_job_function: details.other_job_function,
          client_name: details.client_name,
          company_name: details.company_name,
          designation: details.designation,
          location: details.location,
          contact_number: details.contact_number,
          email: details.email,
          number_of_employees: details.number_of_employees,
          candidate_emails: details.candidate_emails,
          jd_file_buffer: jdBuffer?.toString("base64"),
          jd_file_name: jdFileName,
        }),
      });

      console.log("✅ Email triggered successfully");
    }

    return NextResponse.json({ status: "ok" });

  } catch (error) {
    console.error("❌ Webhook Error:", error);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
