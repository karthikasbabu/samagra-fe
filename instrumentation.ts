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

  // ⏱ Run every 24 hours 
cron.schedule("*/1 * * * *", async () => {
  console.log("⏰ Cron triggered (once every 24 hours)");

    try {
      await runCronTask();
    } catch (err) {
      console.error("❌ Cron failed:", err);
    }
  });
}
