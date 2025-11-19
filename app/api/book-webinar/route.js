import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    const { name, email, phone, amount, webinarId, scheduleId } = body;

    // Sanitize customer_id (Cashfree requirement)
    const safeCustomerId = email.replace(/[^a-zA-Z0-9_-]/g, "_");

    console.log("📦 Creating Cashfree Order For:", body);

    // Create Cashfree Order
    const response = await fetch("https://sandbox.cashfree.com/pg/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": process.env.CASHFREE_APP_ID,
        "x-client-secret": process.env.CASHFREE_SECRET_KEY,
        "x-api-version": "2022-09-01",
      },
      body: JSON.stringify({
        order_amount: amount,
        order_currency: "INR",
        customer_details: {
          customer_name: name,
          customer_id: safeCustomerId,
          customer_email: email,
          customer_phone: phone,
        },

        
        // 🔥 Pass webinar details to success page
        order_meta: {
          return_url: `${process.env.BASE_URL}/webinar-success?order_id={order_id}&name=${encodeURIComponent(
            name
          )}&email=${encodeURIComponent(email)}&phone=${encodeURIComponent(
            phone
          )}&webinarId=${webinarId}&scheduleId=${scheduleId}`,
        },
      }),
    });

    const data = await response.json();
    console.log("🔹 Cashfree Response:", data);

    if (!response.ok) {
      return NextResponse.json(
        { error: data },
        { status: response.status || 400 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("❌ Payment API Error:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
