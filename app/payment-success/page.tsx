"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function PaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const orderId = searchParams.get("order_id");

  const [status, setStatus] = useState<"checking" | "success" | "failed">("checking");

  useEffect(() => {
    if (!orderId) {
      setStatus("failed");
      return;
    }

    const checkPaymentStatus = async () => {
      try {
        const res = await fetch(
          `/api/check-payment-status?order_id=${orderId}`
        );

        const data = await res.json();

        if (data.payment_status === "paid") {
          sessionStorage.removeItem("psychometricForm");
          setStatus("success");

          // ✅ Redirect only if payment is actually paid
          setTimeout(() => {
            router.push("/services/psychometric-test");
          }, 5000);

        } else {
          setStatus("failed");
        }
      } catch (error) {
        console.error("Payment verification failed:", error);
        setStatus("failed");
      }
    };

    checkPaymentStatus();
  }, [orderId, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center p-8 border rounded-lg shadow-md max-w-md w-full">
        
        {status === "checking" && (
          <>
            <h1 className="text-2xl font-bold text-yellow-600 mb-4">
              ⏳ Verifying Payment...
            </h1>
            <p className="text-sm text-gray-500">
              Please wait while we confirm your payment.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <h1 className="text-2xl font-bold text-green-600 mb-4">
              ✅ Payment Successful
            </h1>

            <p className="mb-2 text-gray-700">Your Order ID:</p>

            <p className="font-semibold text-blue-700 mb-4">
              {orderId}
            </p>

            <p className="text-sm text-gray-500 mb-3">
              Our team will process your psychometric assessments shortly.
            </p>

            <p className="text-xs text-gray-400">
              You will be redirected automatically...
            </p>
          </>
        )}

        {status === "failed" && (
          <>
            <h1 className="text-2xl font-bold text-red-600 mb-4">
              ❌ Payment Failed or Cancelled
            </h1>

            <p className="text-sm text-gray-500 mb-4">
              Your payment was not completed. Please try again.
            </p>

            <button
             onClick={() =>
        router.push(`/services/psychometric-test?retry=true&order_id=${orderId}`)}
              className="rounded-full bg-[#0A1B6F] px-6 py-2 text-sm font-semibold text-white hover:bg-[#122b9c]"
            >
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function PaymentSuccess() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PaymentContent />
    </Suspense>
  );
}
