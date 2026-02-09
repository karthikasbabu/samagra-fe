import cron from "node-cron";
import { runCronTask } from "@/lib/cron-task";

let cronStarted = false;

export async function register() {
  // 🚨 CRITICAL: only run in Node runtime
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  // 🚨 Prevent duplicate cron registration (hot reload / dev)
  if (cronStarted) return;
  cronStarted = true;

  console.log("🕒 Initializing node-cron");

  // ⏱ Run every 10 minutes (recommended)
cron.schedule("*/10 * * * *", async () => {
  console.log("⏰ Cron triggered (every 10 minutes)");

    try {
      await runCronTask();
    } catch (err) {
      console.error("❌ Cron failed:", err);
    }
  });
}
