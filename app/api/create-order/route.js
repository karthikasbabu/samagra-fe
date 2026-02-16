import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { candidateEmails, clientDetails } = body;

    if (!candidateEmails || candidateEmails.length === 0) {
      return NextResponse.json(
        { error: "No candidates" },
        { status: 400 }
      );
    }

    const count = candidateEmails.length;
    const pricePerUnit = count >= 5 ? 650 : 850;
    const totalAmount = count * pricePerUnit;

    const orderRequest = {
      order_amount: totalAmount,
      order_currency: "INR",
      order_id: "ORDER_" + Date.now(),
      customer_details: {
        customer_id: "CUST_" + Date.now(),
        customer_email: clientDetails.email,
        customer_phone: clientDetails.contact_number,
      },
      order_meta: {
        return_url:
          "http://localhost:3000/payment-success?order_id={order_id}",
      },
    };

    const response = await fetch(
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
        body: JSON.stringify(orderRequest),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Cashfree API Error:", data);
      return NextResponse.json(data, { status: 500 });
    }

    return NextResponse.json({
      payment_session_id: data.payment_session_id,
      totalAmount,
    });

  } catch (error) {
    console.error("🔥 FULL CASHFREE ERROR:", error);
    return NextResponse.json(
      { error: error.message || "Payment initialization failed" },
      { status: 500 }
    );
  }
}
