import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    console.log("🔥 Cashfree Webhook Received:", body);

    // Example: Only handle successful payments
    if (body.type === "PAYMENT_SUCCESS_WEBHOOK") {
      const orderId = body.data?.order?.order_id;
      const paymentStatus = body.data?.payment?.payment_status;

      console.log("✅ Payment Success for Order:", orderId);
      console.log("Status:", paymentStatus);

      // 👉 You will call Strapi here later
    }

    return NextResponse.json({ status: "received" });
  } catch (error) {
    console.error("❌ Webhook error:", error);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
