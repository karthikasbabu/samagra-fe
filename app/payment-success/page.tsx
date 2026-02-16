"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function PaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const orderId = searchParams.get("order_id");

  useEffect(() => {
    // Redirect after 5 seconds
    const timer = setTimeout(() => {
      router.push("/services/psychometric-test");
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center p-8 border rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          ✅ Payment Successful
        </h1>

        <p className="mb-2 text-gray-700">
          Your Order ID:
        </p>

        <p className="font-semibold text-blue-700 mb-4">
          {orderId || "Processing..."}
        </p>

        <p className="text-sm text-gray-500 mb-3">
          Our team will process your psychometric assessments shortly.
        </p>

        <p className="text-xs text-gray-400">
          You will be redirected automatically...
        </p>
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
