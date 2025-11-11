// /app/api/verify-payment/route.js
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { order_id } = await req.json();

    if (!order_id) {
      return NextResponse.json({ error: "Missing order_id" }, { status: 400 });
    }

    // ✅ Use Sandbox or Production based on your setup
    const CASHFREE_BASE_URL = process.env.NODE_ENV === "production"
      ? "https://api.cashfree.com/pg/orders"
      : "https://sandbox.cashfree.com/pg/orders";

    const res = await fetch(`${CASHFREE_BASE_URL}/${order_id}`, {
      method: "GET",
      headers: {
        accept: "application/json",
        "x-client-id": process.env.CASHFREE_APP_ID,
        "x-client-secret": process.env.CASHFREE_SECRET_KEY,
        "x-api-version": "2023-08-01",
      },
    });

    const data = await res.json();

    // ✅ Optionally: save payment success info to your DB here

    return NextResponse.json({ data });
  } catch (err) {
    console.error("Verify Payment Error:", err);
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 }
    );
  }
}
