"use client";
import { useState } from "react";
import styles from '../../styles/Home.module.css'

export default function FaqAndCommunity() {
  const [openIndex, setOpenIndex] = useState<number | null>(null); // single open index

  const faqs = [
    { q: "What is Samagra Learning?", a: "" },
    {
      q: "How do I book a webinar?",
      a: `Simply visit our Webinars page, select the session you’re interested in, and click "Book Now."
      You’ll receive a confirmation email/WhatsApp message with your unique join link and calendar invite.`,
    },
    { q: "Are the webinars free?", a: "" },
    { q: "What is the SPACE Community?", a: "" },
    { q: "Do you provide recordings if I miss a webinar?", a: "" },
  ];

  return (
    <div
      className="w-full flex flex-col items-center bg-white"
      style={{ marginLeft: "-80px" }}
    >
      {/* FAQ Section */}
      <section className="w-full max-w-5xl mx-auto py-20 px-0">
        <h2
          style={{
            color: "var(--neutral-neutral-900, #1E242C)",
            fontFamily: "Microsoft Sans Serif, sans-serif",
            fontSize: "56px",
            fontStyle: "normal",
            fontWeight: 400,
            lineHeight: "120%",
            marginBottom: "48px",
          }}
        >
          Frequently asked Questions
        </h2>

        {/* ✅ FIX — Split into 2 columns manually */}
        <div className="grid md:grid-cols-2 gap-50">
          {Array.from({ length: 2 }).map((_, col) => (
            <div key={col} className="flex flex-col gap-6">
              {faqs
                .filter((_, idx) => idx % 2 === col)
                .map((faq, i) => {
                  // compute the actual index
                  const realIndex = faqs.findIndex(
                    (_, idx) => idx % 2 === col && Math.floor(idx / 2) === i
                  );
                  const isOpen = openIndex === realIndex;

                  return (
                    <div
                      key={realIndex}
                      onClick={() =>
                        setOpenIndex(isOpen ? null : realIndex)
                      }
                      className={`cursor-pointer rounded-2xl border ${
                        isOpen
                          ? "bg-[#F3F8FF] border-[#BBD6FF] shadow-[0_4px_30px_rgba(0,43,107,0.15)]"
                          : "border-[#EDEEF0] bg-white"
                      } p-6 w-145 transition-all duration-300 flex`}
                    >
                      {/* Number */}
                      <span
                        style={{
                          display: "flex",
                          width: "56px",
                          height: "56px",
                          padding: "13px 12px",
                          justifyContent: "center",
                          alignItems: "center",
                          borderRadius: "48px",
                          background: "var(--neutral-neutral-50, #EDEEF0)",
                          color: "#002B6B",
                          fontFamily: "Manrope, sans-serif",
                          fontSize: "18px",
                          fontWeight: 500,
                          flexShrink: 0,
                          border: "1px solid #EDEEF0",
                        }}
                      >
                        {String(realIndex + 1).padStart(2, "0")}
                      </span>

                      {/* Question & Toggle */}
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <h3 className="text-[#1E242C] text-[20px] font-[Microsoft Sans Serif] leading-[120%] mt-4 px-4">
                            {faq.q}
                          </h3>
                          <span
                            className={`text-[24px] font-light ${
                              isOpen
                                ? "text-[#002B6B]"
                                : "text-[#00B0EE]"
                            }`}
                          >
                            {isOpen ? "×" : "+"}
                          </span>
                        </div>

                        {isOpen && faq.a && (
                          <p className="mt-4 text-[#4B5563] text-[16px] leading-[150%] font-[Microsoft Sans Serif]">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          ))}
        </div>
      </section>


    </div>
  );
}
