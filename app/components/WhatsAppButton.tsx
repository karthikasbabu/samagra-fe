"use client";
import Image from "next/image";
import Link from "next/link";

export default function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/8590666933" // 👉 replace with your WhatsApp number (with country code)
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center 
w-11 h-11 rounded-full 
bg-gradient-to-br from-[#350282] to-[#69c1ff] 
shadow-lg hover:scale-110 transition-transform duration-300"

    >
      <Image
        src="/images/Whatsapp.svg" // 👉 Place this image inside your /public/images folder
        alt="WhatsApp"
        width={30}
        height={30}
        className="object-contain"
      />
    </Link>
  );
}
