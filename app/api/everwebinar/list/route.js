import { NextResponse } from "next/server";

const API_KEY = process.env.EVERWEBINAR_API_KEY;

export async function GET() {
  
  try {
    const res = await fetch(
      "https://api.webinarjam.com/everwebinar/webinars",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key: API_KEY }),
      }
    );

    const data = await res.json();

    return NextResponse.json({
      status: data.status,
      webinars: data.webinars || [],
    });
  } catch (error) {
    console.error("EverWebinar Error:", error);
    return NextResponse.json(
      {
        status: "error",
        webinars: [],
        message: "Failed to fetch webinars",
      },
      { status: 500 }
    );
    
  }
}
