import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const formData = await req.formData();

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    console.log("STRAPI TOKEN:", process.env.STRAPI_API_TOKEN);

    console.log("REQUEST STATUS BEING SENT:", "draft");

    const jdFile = formData.get("jd_file");
    const candidateEmails = JSON.parse(formData.get("candidateEmails"));
    const clientDetails = JSON.parse(formData.get("clientDetails"));
    const jobFunction = formData.get("job_function");
    const otherJobFunction = formData.get("other_job_function");

    if (!jdFile) {
      return NextResponse.json({ error: "JD file missing" }, { status: 400 });
    }

    const count = candidateEmails.length;
    const pricePerUnit = count >= 5 ? 650 : 850;
    const totalAmount = count * pricePerUnit;

    const orderId = "ORDER_" + Date.now();

    /* ========= Upload JD to Strapi ========= */

    const uploadData = new FormData();
    uploadData.append("files", jdFile);

    const uploadResponse = await fetch(`${process.env.STRAPI_URL}/api/upload`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
        body: uploadData,
      }
    );

    if (!uploadResponse.ok) {
      const err = await uploadResponse.text();
      console.error("Upload Error:", err);
      return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }

    const uploadedFile = await uploadResponse.json();
    const fileId = uploadedFile[0].id;

    /* ========= Create Strapi Entry ========= */

    const strapiResponse = await fetch(`${process.env.STRAPI_URL}/api/psychometric-requests`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
        body: JSON.stringify({
  data: {
    order_id: orderId,              
    request_status: "draft",
    payment_status: "pending",   
    amount: totalAmount,      

    candidate_mode:
      candidateEmails.length > 1 ? "multiple" : "single",

    job_function: jobFunction,
    other_job_function: otherJobFunction || null,
    client_name: clientDetails.client_name,
    company_name: clientDetails.company_name,
    designation: clientDetails.designation,
    contact_number: clientDetails.contact_number,
    location: clientDetails.location,
    number_of_employees: Number(clientDetails.number_of_employees),
    email: clientDetails.email,
    candidate_emails: candidateEmails,
    jd_file: fileId,
  },
}),
      }
    );


// ✅ DEFINE FIRST
const strapiData = await strapiResponse.json();

// ✅ THEN LOG
console.log("🔥 STRAPI RESPONSE DATA:", strapiData);

    if (!strapiResponse.ok) {
      const err = await strapiResponse.text();
      console.error("Strapi Error:", err);
      return NextResponse.json({ error: "Strapi failed" }, { status: 500 });
    }

    /* ========= Create Cashfree Order ========= */

    const cashfreeResponse = await fetch(
      process.env.CASHFREE_ENV === "production"
        ? "https://api.cashfree.com/pg/orders"
        : "https://sandbox.cashfree.com/pg/orders",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-client-id": process.env.CASHFREE_APP_ID,
          "x-client-secret": process.env.CASHFREE_SECRET_KEY,
          "x-api-version": "2022-09-01",
        },
        body: JSON.stringify({
          order_amount: totalAmount,
          order_currency: "INR",
          order_id: orderId,
          customer_details: {
            customer_id: "CUST_" + Date.now(),
            customer_email: clientDetails.email,
            customer_phone: clientDetails.contact_number,
          },
          order_meta: {
            return_url: `${baseUrl}/payment-success?order_id={order_id}`,
            notify_url:
              process.env.CASHFREE_ENV === "production"
                ? `${baseUrl}/api/cashfree-webhook`
                : undefined,
          },
        }),
      }
    );

    const cashfreeData = await cashfreeResponse.json();

    if (!cashfreeResponse.ok) {
      console.error("Cashfree Error:", cashfreeData);
      return NextResponse.json({ error: "Cashfree failed" }, { status: 500 });
    }

    return NextResponse.json({
      payment_session_id: cashfreeData.payment_session_id,
    });

  } catch (error) {
    console.error("Create Order Error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
