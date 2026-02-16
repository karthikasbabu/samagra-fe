"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function PaymentContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");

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

        <p className="text-sm text-gray-500">
          Our team will process your psychometric assessments shortly.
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
