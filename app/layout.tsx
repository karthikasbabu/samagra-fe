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
         {/*<link rel="preload" as="image" href="/images/white-logo.png" />
         <link rel="preload" as="video" href="/videos/home-video1.mp4" />
         <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/uicons@2.2.0/css/uicons-regular-rounded.css" />*/}

         <Script
          src="https://sdk.cashfree.com/js/ui/2.0.0/cashfree.sandbox.js"
          strategy="beforeInteractive"
        />
        
         {/*{[
          "AGTE-01.png", "Almaraghi.png", "Alzico-01.png", "Best Bakery-01.png",
          "Cigma-01.png", "Danat Group-01.png", "Diaz Invest-01.png", "Essar-01.png",
          "Greentech-01.png", "Kabani-01.png", "Kallat-01.png", "Lakshya-01.png",
          "Ma_din Polytechnic College-01.png", "Mother_s-01.png", "Navio-01.png",
          "Parambadan-01.png", "Pradeep-01.png", "Silver Line-01.png",
          "Toughie-01.png", "Univend-01.png",
        ].map((logo) => (
          <link
            key={logo}
            rel="preload"
            as="image"
            href={`/images/clients/${logo}`}
          />
        ))}*/}
      </head>
      <body className="bg-white text-gray-900">{children}
     <ChatbotPage />
      </body>
    </html>
  );
}
