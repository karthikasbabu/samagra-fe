import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    console.log("🔥 Incoming Register Request Body:", body);

    // Extract first and last name
    const fullName = body.name || "";
    const [firstName, ...rest] = fullName.split(" ");
    const lastName = rest.join(" ") || "User";

    // IMPORTANT — scheduleId comes from frontend as body.scheduleId
    const scheduleId = Number(body.scheduleId);

    console.log("🟡 DEBUG scheduleId:", scheduleId, typeof scheduleId);

    const payload = {
      api_key: process.env.EVERWEBINAR_API_KEY,
      webinar_id: Number(body.webinarId),
      schedule: scheduleId,      // <-- FIXED (THIS WAS THE ENTIRE ISSUE)
      first_name: firstName,
      last_name: lastName,
      email: body.email,
      phone: body.phone,
    };

    console.log("📩 Sending EverWebinar Registration Payload:", payload);

    const response = await fetch(
      "https://api.webinarjam.com/everwebinar/register",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();
    console.log("📨 EverWebinar Register Response:", data);

    return NextResponse.json(data);

  } catch (error) {
    console.error("❌ Registration Error:", error);
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    );
  }
}
