"use client";
import { useState } from "react";
import styles from '../../styles/Home.module.css';

export default function FaqAndCommunity() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
    <div className={styles.faqWrapper}>
      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <h2 className={styles.faqTitle}>Frequently asked Questions</h2>

        <div className={styles.faqGrid}>
          {Array.from({ length: 2 }).map((_, col) => (
            <div key={col} className={styles.faqColumn}>
              {faqs
                .filter((_, idx) => idx % 2 === col)
                .map((faq, i) => {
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
                      className={`${styles.faqItem} ${isOpen ? styles.faqOpen : ""}`}
                    >
                      <span className={styles.faqNumber}>
                        {String(realIndex + 1).padStart(2, "0")}
                      </span>

                      <div className={styles.faqContent}>
                        <div className={styles.faqHeader}>
                          <h3 className={styles.faqQuestion}>{faq.q}</h3>
                          <span
                            className={`${styles.faqToggle} ${
                              isOpen ? styles.open : styles.closed
                            }`}
                          >
                            {isOpen ? "×" : "+"}
                          </span>
                        </div>

                        {isOpen && faq.a && (
                          <p className={styles.faqAnswer}>{faq.a}</p>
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
