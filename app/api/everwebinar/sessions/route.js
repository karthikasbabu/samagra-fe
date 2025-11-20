import { NextResponse } from "next/server";

const EVERWEBINAR_API_KEY = process.env.EVERWEBINAR_API_KEY;

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const webinarId = searchParams.get("webinar_id");

    if (!webinarId) {
      return NextResponse.json(
        { error: "webinar_id is required" },
        { status: 400 }
      );
    }

    console.log("===== FETCHING WEBINAR SESSIONS =====");
    console.log("Using API Key:", EVERWEBINAR_API_KEY ? "LOADED" : "NOT LOADED");
    console.log("Webinar ID sent:", webinarId);

    const apiUrl = "https://api.webinarjam.com/everwebinar/webinar";

    const payload = {
      api_key: EVERWEBINAR_API_KEY,
      webinar_id: webinarId,
    };

    console.log("Calling EverWebinar URL:", apiUrl);
    console.log("Payload:", payload);

    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    console.log("EverWebinar raw response status:", res.status);
    console.log("EverWebinar raw response headers:", res.headers);

    const raw = await res.text();
    console.log("EverWebinar RAW RESPONSE BODY:", raw);

    // Parse returned JSON
    let data;
    try {
      data = JSON.parse(raw);
    } catch (err) {
      console.error("JSON PARSE ERROR:", err);
      return NextResponse.json(
        { error: "Invalid JSON received", raw },
        { status: 500 }
      );
    }

    // Extract clean values
    const webinar = data?.webinar;
    if (!webinar) {
      return NextResponse.json(
        { error: "Webinar not found", raw: data },
        { status: 404 }
      );
    }

    // Build clean response
    const formatted = {
      status: "success",
      webinar: {
        webinar_id: webinar.webinar_id,
        webinar_hash: webinar.webinar_hash,
        title: webinar.title,
        description: webinar.description,
        registration_fee: webinar.registration_fee || 0,
        registration_currency: webinar.registration_currency || "INR",
        schedules: webinar.schedules || [],
        presenters: webinar.presenters || [],
      },
    };

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("SESSION ROUTE ERROR:", error);
    return NextResponse.json(
      { error: "Failed to fetch webinar sessions" },
      { status: 500 }
    );
  }
}
