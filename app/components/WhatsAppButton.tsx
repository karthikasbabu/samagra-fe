"use client";
import Image from "next/image";
import Link from "next/link";

export default function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/8590666933" // replace with your WhatsApp number
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
     className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#350282] to-[#69c1ff] shadow-lg hover:scale-110 transition-transform duration-300" >
      <Image
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp Icon"
        width={34}
        height={34}
        className="object-contain"
      />
    </Link>
  );
}
