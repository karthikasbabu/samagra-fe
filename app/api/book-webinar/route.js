import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, email, amount, phone} = await req.json();

    // Call Cashfree API from backend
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
  customer_id: email.replace(/[^a-zA-Z0-9_-]/g, "_"), // ✅ make it alphanumeric
  customer_email: email,
  customer_phone: phone,
},
 order_meta: {
    return_url: `http://localhost:3000/webinar-success?order_id={order_id}`,
  },
      }),
    });

     const data = await response.json();
    console.log("🔹 Cashfree response:", data);

    if (!response.ok) {
      console.error("Cashfree API Error:", data);
      return NextResponse.json({ error: data }, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Payment API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
