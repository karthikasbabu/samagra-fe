export default function ForgotPasswordPage() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">
      <h1 className="text-3xl font-bold mb-4">Forgot Password</h1>
      <p className="text-gray-600 mb-6">Enter your email to reset your password.</p>
      <input
        type="email"
        placeholder="Email"
        className="border border-gray-300 rounded-md px-4 py-2 w-80 mb-4"
      />
      <button className="bg-[#00B2FF] text-white px-6 py-2 rounded-md hover:bg-[#009BE0] transition">
        Send Reset Link
      </button>
    </div>
  );
}
