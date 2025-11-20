// app/layout.tsx
import React from "react";
import "../app/globals.css";
import Script from "next/script";
import ChatbotPage from "./chatbot/page";

export const metadata = {
  title: {
    default: "Samagra - Business Training and Coaching Kerala",
    template: "%s | Samagra",
  },
  icons: {
    icon: "/favicon.svg?v=3",
  },
  
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
         <Script
          src="https://sdk.cashfree.com/js/ui/2.0.0/cashfree.sandbox.js"
          strategy="beforeInteractive"
        />
        
      </head>
      <body className="bg-white text-gray-900">{children}
     <ChatbotPage />
      </body>
    </html>
  );
}
