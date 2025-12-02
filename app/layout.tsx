// app/layout.tsx
import "../app/globals.css";
import Script from "next/script";
import ChatbotPage from "./chatbot/page";
import { Poppins, Manrope, Saira } from "next/font/google";

// Google Fonts
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const saira = Saira({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Samagra - Business Training and Coaching Kerala",
    template: "%s | Samagra",
  },
  icons: {
    icon: "/favicon.svg?v=3",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.className} ${manrope.className} ${saira.className}`}
    >
      <head>
        {/* Cashfree Script */}
        <Script
          src="https://sdk.cashfree.com/js/ui/2.0.0/cashfree.sandbox.js"
          strategy="beforeInteractive"
        />
      </head>

      <body className="bg-white text-gray-900">
        {children}

        {/* Global Chatbot */}
        <ChatbotPage />
      </body>
    </html>
  );
}
