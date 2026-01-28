// app/layout.tsx
import "../app/globals.css";
import Script from "next/script";
import ChatbotPage from "./chatbot/page";
import {  Manrope } from "next/font/google";




const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});


export const metadata = {
  title: {
    default: "Samagra - Business Training and Coaching",
    template: "%s | Samagra",
  },
  icons: {
    icon: "/favicon.svg?v=3",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  console.log(
    "RECAPTCHA SITE KEY:",
    process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
  );
  return (
    <html
      lang="en"
      className={`${manrope.className}`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: `
  .heroNavbar {
    background:#fff; border-radius:70px; width:94%; max-width:1500px;
    padding:0 20px; margin:15px auto; display:flex;
    align-items:center; justify-content:space-between;
    box-shadow:0 6px 25px rgba(0,0,0,0.08);
    position:fixed; top:0; left:50%; transform:translateX(-50%);
    z-index:50;
  }
  .logo { width:160px; height:auto; object-fit:contain; }
  .heroHeading {
    font-size:32px; color:#fff; text-align:left; margin-top:80px;
    font-family:'Poppins',sans-serif; line-height:1.2;
  }
  .heroSubtext {
    font-size:16px; color:#fff; font-family:'Manrope',sans-serif;
    margin-top:12px; line-height:22px; opacity:0.9;
  }
  header { position:relative; height:100vh; overflow:hidden; }
`}} />

        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
          strategy="afterInteractive"
        />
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
