"use client";

import Image from "next/image";
import Link from "next/link";

export default function WhatsAppBanner() {
  return (
    <section className="w-full flex justify-center px-4 py-20 bg-white">
      <div className="w-full max-w-6xl flex flex-col items-center gap-10">

        {/* Banner Image */}
        <Link
          href="https://wa.me/919288021552"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Join our WhatsApp Community"
          className="w-full"
        >
          <div className="relative w-full rounded-[40px] overflow-hidden shadow-xl hover:scale-[1.01] transition-transform duration-300">
            <Image
              src="/images/whatsapp-banner.jpg"
              alt="Join our WhatsApp Community"
              width={1200}
              height={420}
              quality={100}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </Link>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
  {/* Join Us Button */}

  <a
  href="https://chat.whatsapp.com/BvKq3O6aQNrJvojbGQYs8G"
  target="_blank"
  rel="noopener noreferrer"
  className="
    rounded-full 
    bg-[#00B0EE] 
    hover:bg-[#003BB3] 
    text-white 
    shadow-md 
    transition-all 
    text-base 
    font-medium 
    px-8 
    py-3 
    sm:px-10 
    sm:py-4 
    sm:text-lg 
    w-auto 
    max-w-full 
    text-center 
    break-words 
    whitespace-normal 
    leading-snug
    inline-block
  "
>
  Join Our Free WhatsApp Community
</a>

</div>

      </div>
    </section>
  );
}
