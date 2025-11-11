"use client";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function WebinarSuccess() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const order_id = searchParams.get("order_id");
  const [status, setStatus] = useState<"loading" | "success" | "failed">("loading");

  useEffect(() => {
    if (!order_id) return;

    async function verifyPayment() {
      try {
        const res = await fetch("/api/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order_id }),
        });
        const data = await res.json();

        if (data?.data?.order_status === "PAID") {
          setStatus("success");
          // ✅ Redirect after 5 seconds
          setTimeout(() => {
            router.push("/");
          }, 5000);
        } else {
          setStatus("failed");
          setTimeout(() => {
            router.push("/");
          }, 5000);
        }
      } catch (err) {
        console.error(err);
        setStatus("failed");
        setTimeout(() => {
          router.push("/");
        }, 5000);
      }
    }

    verifyPayment();
  }, [order_id, router]);

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
        {status === "loading" && (
          <p className="text-lg text-gray-700 animate-pulse">
            Verifying your payment...
          </p>
        )}

        {status === "success" && (
          <div>
            <h1
              className="text-3xl font-bold mb-3"
              style={{ color: "#2a0c7b" }}
            >
              ✅ Payment Successful!
            </h1>
            <p className="text-lg text-gray-800">
              Thank you for registering for the webinar!
            </p>
            <p className="text-lg text-gray-800">
              Webinar link will be sent to your registered email.
            </p>
            <p
              className="mt-2 text-sm font-medium"
              style={{ color: "#3270e3" }}
            >
              Register ID: {order_id}
            </p>
            <p className="mt-3 text-gray-500 text-sm">
              Redirecting you to the home page...
            </p>
          </div>
        )}

        {status === "failed" && (
          <div>
            <h1
              className="text-3xl font-bold mb-3"
              style={{ color: "#2a0c7b" }}
            >
              ❌ Payment Failed
            </h1>
            <p className="text-lg text-gray-800">
              Your payment could not be verified.
            </p>
            <p className="mt-3 text-gray-500 text-sm">
              Redirecting you to the home page...
            </p>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
