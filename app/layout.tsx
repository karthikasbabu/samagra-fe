// app/layout.tsx
import React from "react";
import "../app/globals.css";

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
        
      </head>
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  );
}
