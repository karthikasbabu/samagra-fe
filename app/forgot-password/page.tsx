"use client";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }

    // (You can trigger your backend API call here)
    toast.success("Password reset link sent to your email!");
    setEmail(""); // optional — clear field
  };

  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">
      <Toaster position="top-center" reverseOrder={false} />

      <h1 className="text-3xl font-bold mb-4">Forgot Password</h1>
      <p className="text-gray-600 mb-6">
        Enter your email to reset your password.
      </p>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="border border-gray-300 rounded-md px-4 py-2 w-80 mb-4"
      />

      <button
        onClick={handleSubmit}
        className="bg-[#00B2FF] text-white px-6 py-2 rounded-md hover:bg-[#009BE0] transition"
      >
        Send Reset Link
      </button>
    </div>
  );
}
