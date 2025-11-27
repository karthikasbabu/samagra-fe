"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function WebinarSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Query Params
  const order_id = searchParams.get("order_id");
  const name = searchParams.get("name");
  const email = searchParams.get("email");
  const phone = searchParams.get("phone");
  const webinarId = searchParams.get("webinarId");
  const scheduleId = searchParams.get("scheduleId");

  const [status, setStatus] =
    useState<"loading" | "success" | "failed" | "registering">("loading");

  useEffect(() => {
    if (!order_id) {
      setStatus("failed");
      return;
    }

    async function verifyAndRegister() {
      try {
        // 1️⃣ VERIFY PAYMENT
        const verifyRes = await fetch("/api/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order_id }),
        });

        const verifyData = await verifyRes.json();

        console.log("🔍 Payment Verification Response:", verifyData);

        const paymentStatus =
          verifyData?.order_status ||
          verifyData?.data?.order_status ||
          verifyData?.orderStatus;

        if (paymentStatus !== "PAID") {
          console.warn("❌ Payment not confirmed. Status:", paymentStatus);
          setStatus("failed");
          setTimeout(() => router.push("/"), 5000);
          return;
        }

        // Ensure user details exist
        if (!name || !email || !phone || !webinarId || !scheduleId) {
          console.error("❌ Missing registration info in URL");
          setStatus("failed");
          setTimeout(() => router.push("/"), 5000);
          return;
        }

        // 2️⃣ STATIC WEBINAR MODE — SKIP EVERWEBINAR
        console.log("✔ Payment Verified — Skipping EverWebinar registration (static webinars).");

        setStatus("success");

        // Redirect after success
        setTimeout(() => router.push("/"), 5000);
      } catch (err) {
        console.error("❌ Error in verification:", err);
        setStatus("failed");
        setTimeout(() => router.push("/"), 5000);
      }
    }

    verifyAndRegister();
  }, [order_id, name, email, phone, webinarId, scheduleId, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      {status === "loading" && (
        <p className="text-lg text-gray-700 animate-pulse">
          Verifying your payment...
        </p>
      )}

      {status === "registering" && (
        <p className="text-lg text-blue-600 animate-pulse">
          Payment successful! Registering you for the webinar...
        </p>
      )}

      {status === "success" && (
        <div>
          <h1 className="text-3xl font-bold mb-3" style={{ color: "#2a0c7b" }}>
            🎉 You&apos;re Successfully Registered!
          </h1>
          <p className="text-lg text-gray-800">Your payment is confirmed.</p>
          <p className="text-lg text-gray-800">
            A confirmation has been sent to <b>{email}</b>.
          </p>
          <p className="mt-2 text-sm font-medium" style={{ color: "#3270e3" }}>
            Order ID: {order_id}
          </p>
          <p className="mt-3 text-gray-500 text-sm">
            Redirecting you to the home page...
          </p>
        </div>
      )}

      {status === "failed" && (
        <div>
          <h1 className="text-3xl font-bold mb-3" style={{ color: "#c0392b" }}>
            ❌ Payment or Registration Failed
          </h1>
          <p className="text-lg text-gray-800">
            Something went wrong. If money was deducted, please contact support.
          </p>
          <p className="mt-3 text-gray-500 text-sm">
            Redirecting you to the home page...
          </p>
        </div>
      )}
    </div>
  );
}

export default function WebinarSuccess() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<p className="text-center py-10">Loading...</p>}>
        <WebinarSuccessContent />
      </Suspense>
      <Footer />
    </>
  );
}
