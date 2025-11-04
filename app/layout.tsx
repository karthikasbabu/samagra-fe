// app/layout.tsx
import React from "react"
import "../app/globals.css"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
  <link
    href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
</head>

      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  )
}
export const metadata = {
  icons: {
    icon: "/favicon.ico?v=3", 

  },
};
