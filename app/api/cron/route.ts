import { NextResponse } from "next/server";
import { runCronTask } from "@/lib/cron-task";

export async function GET(request: Request) {
  console.log("🔥 CRON API HIT");

  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  // 🔥 THIS WAS MISSING
  await runCronTask();

  console.log("✅ Cron executed");

  return NextResponse.json({ ok: true });
}
