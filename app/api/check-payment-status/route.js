import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const orderId = searchParams.get("order_id");

    if (!orderId) {
      return NextResponse.json(
        { error: "Missing order_id" },
        { status: 400 }
      );
    }

    // 🔍 Fetch from Strapi
    const res = await fetch(
      `${process.env.STRAPI_URL}/api/psychometric-requests?filters[order_id][$eq]=${orderId}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
      }
    );

    const data = await res.json();

    if (!res.ok) {
      console.error("Strapi error:", data);
      return NextResponse.json(
        { error: "Strapi request failed" },
        { status: 500 }
      );
    }

    if (!data.data || data.data.length === 0) {
      return NextResponse.json({ payment_status: "not_found" });
    }

    return NextResponse.json({
      payment_status: data.data[0].payment_status,
    });

  } catch (error) {
    console.error("Check payment error:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
