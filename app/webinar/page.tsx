"use client";

import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CalendarDays } from "lucide-react";
import styles from "./webinar.module.css";
import ChatbotPage from "../chatbot/page";
import WhatsAppButton from "../components/WhatsAppButton";

declare global {
  interface Window {
    Cashfree: new (options: { mode: "sandbox" | "production" }) => CashfreeInstance;
  }
}

interface CashfreeInstance {
  checkout(options: { paymentSessionId: string; redirectTarget?: "_self" | "_blank" }): Promise<unknown>;
}

type Session = {
  schedule: number;
  date: string;
  comment: string;
};

type Webinar = {
  webinar_id: number;
  webinar_hash: string;
  title: string;
  description: string;
  schedules?: string[];
  sessions: Session[];
  registration_fee?: number;
  registration_currency?: string;
};

export default function WebinarListPage() {
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [selectedWebinar, setSelectedWebinar] = useState<Webinar | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState(1);
  const [cashfree, setCashfree] = useState<CashfreeInstance | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [paying, setPaying] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    company: "",
    date: "",
    price: "",
  });

  // Cashfree
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.onload = () => {
      if ("Cashfree" in window) setCashfree(new window.Cashfree({ mode: "sandbox" }));
    };
    document.body.appendChild(script);
  }, []);

  // ----------------------------
  // STATIC WEBINARS (REPLACES API)
  // ----------------------------
  useEffect(() => {
    const staticWebinars: Webinar[] = [
      {
        webinar_id: 101,
        webinar_hash: "abc123",
        title: "Mastering AI for Business Growth",
        description: "Learn how AI tools can automate workflows, boost sales, and transform your business.",
        registration_fee: 199,
        registration_currency: "INR",
        sessions: [
          {
            schedule: 1,
            date: "2025-12-05 08:00 PM",
            comment: "Evening Batch",
          },
          {
            schedule: 2,
            date: "2025-12-08 11:00 AM",
            comment: "Morning Batch",
          },
        ],
      },
      {
        webinar_id: 102,
        webinar_hash: "xyz998",
        title: "Digital Marketing Blueprint 2025",
        description: "A complete step-by-step guide to building powerful digital marketing funnels.",
        registration_fee: 149,
        registration_currency: "INR",
        sessions: [
          {
            schedule: 1,
            date: "2025-12-10 07:00 PM",
            comment: "Live Session",
          },
          {
            schedule: 2,
            date: "2025-12-13 05:00 PM",
            comment: "Weekend Batch",
          },
        ],
      },
      {
        webinar_id: 103,
        webinar_hash: "lmn555",
        title: "Build & Monetize Your Personal Brand",
        description: "Learn how to grow your personal brand using social media and content strategy.",
        registration_fee: 99,
        registration_currency: "INR",
        sessions: [
          {
            schedule: 1,
            date: "2025-12-15 06:30 PM",
            comment: "Evening Class",
          },
        ],
      },
    ];

    setWebinars(staticWebinars);
    setLoading(false);
  }, []);

  // ----------------------------
  // STATIC SESSION LOADER (REPLACES API)
  // ----------------------------
  const loadWebinarSessions = (webinar: Webinar) => {
    setSessionsLoading(true);

    setSelectedWebinar({
      ...webinar,
      registration_fee: webinar.registration_fee ?? 0,
      registration_currency: webinar.registration_currency ?? "INR",
      sessions: webinar.sessions ?? [],
    });

    setFormData((prev) => ({
      ...prev,
      price: String(webinar.registration_fee ?? 0),
      date: "",
    }));

    setTimeout(() => setSessionsLoading(false), 300);
  };

  // Input
  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Payment
  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaying(true);

    try {
      const payRes = await fetch("/api/book-webinar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          amount: Number(formData.price),
          webinarId: selectedWebinar?.webinar_id,
          scheduleId: parseInt(formData.date, 10),
        }),
      });

      const payData = await payRes.json();
      const sessionId = payData?.payment_session_id;

      if (!sessionId) {
        alert("Payment session missing");
        setPaying(false);
        return;
      }

      await cashfree?.checkout({
        paymentSessionId: sessionId,
        redirectTarget: "_self",
      });
    } catch (err) {
      alert("Payment error");
      console.error(err);
    }

    setPaying(false);
  };

  if (loading) return <p className="text-center py-20 animate-pulse">Loading...</p>;

  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className={styles.webinarpage}>
        <section className={styles.hero}>
          <h1 className="text-4xl font-semibold animate-fadein">Join Our Upcoming Webinars</h1>
          <p className="animate-fadein-slow mt-2">Learn from experts, explore insights, and grow your skills.</p>
        </section>

        {/* CARDS */}
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4 py-10">
          {webinars.map((w, idx) => (
            <motion.div
              key={w.webinar_id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.18 }}
              whileHover={{ scale: 1.03 }}
              className={`${styles.presenterCard} p-6 rounded-xl shadow-lg transition-all`}
            >
              <h3 className="text-2xl text-white font-semibold mb-3">{w.title}</h3>
              <p className="text-gray-200 mb-6">{w.description}</p>

              {/* Upcoming Sessions */}
              {Array.isArray(w.sessions) && w.sessions.length > 0 && (
                <div className="mb-5">
                  <p className="text-gray-300 font-semibold mb-4 flex items-center gap-2 text-center justify-center">
                    <CalendarDays size={20} /> Upcoming Sessions:
                  </p>

                  {w.sessions.slice(0, 4).map((session, index) => {
                    const formatted = new Date(session.date).toLocaleString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true,
                    });
                    return (
                      <p key={index} className="text-gray-300 text-sm">
                        • {formatted}
                      </p>
                    );
                  })}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setModalStep(1);
                  setSelectedWebinar(null);
                  setFormData((p) => ({ ...p, date: "" }));
                  loadWebinarSessions(w);
                  setShowModal(true);
                }}
                className="mt-4 px-6 py-3 rounded-full bg-white text-[#04016C] font-semibold shadow"
              >
                Register Now
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* MODAL */}
        <AnimatePresence>
          {showModal && selectedWebinar && (
            <motion.div
              className={styles.modalBackdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className={styles.modalContent}
                initial={{ scale: 0.85, opacity: 0, y: 40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <button className={styles.closeBtn} onClick={() => setShowModal(false)}>
                  <X />
                </button>

                {/* STEP 1 */}
                {modalStep === 1 && (
                  <>
                    <h2 className="text-2xl font-bold text-[#04016C]">{selectedWebinar.title}</h2>

                    <p className="text-center text-gray-700 mt-2 mb-4 px-4 leading-relaxed">
                      {selectedWebinar.description}
                    </p>

                    {sessionsLoading ? (
                      <p className="py-6">Loading sessions...</p>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setModalStep(2);
                        }}
                        className="flex flex-col items-center w-full"
                      >
                        <label className="font-semibold mt-1 mb-2">Select Session</label>

                        <select
                          value={formData.date}
                          name="date"
                          required
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="border rounded-lg px-4 py-3 w-full shadow-sm"
                        >
                          <option value="">Select a session</option>
                          {selectedWebinar.sessions.map((s, idx) => (
                            <option key={idx} value={String(s.schedule)}>
                              {s.date} {s.comment && `— ${s.comment}`}
                            </option>
                          ))}
                        </select>

                        <div className="mt-7" />

                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="px-7 py-3 rounded-full bg-gradient-to-r from-[#0b1241] to-[#4ab1dd] text-[#fff] shadow font-semibold flex items-center gap-2"
                        >
                          Proceed to Checkout <ArrowRight />
                        </motion.button>
                      </form>
                    )}
                  </>
                )}

                {/* STEP 2 */}
                {modalStep === 2 && (
                  <>
                    <h2 className="text-2xl font-bold text-[#04016C]">Enter Your Details</h2>

                    <form className={styles.modalForm} onSubmit={handlePayment}>
                      <label>Full Name</label>
                      <input name="name" required value={formData.name} onChange={handleChange} />

                      <label>Email</label>
                      <input name="email" type="email" required value={formData.email} onChange={handleChange} />

                      <label>Phone</label>
                      <input name="phone" required value={formData.phone} onChange={handleChange} />

                      <label>Designation</label>
                      <input name="designation" value={formData.designation} onChange={handleChange} />

                      <label>Company</label>
                      <input name="company" value={formData.company} onChange={handleChange} />

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="px-8 py-3 rounded-full bg-gradient-to-r from-[#0b1241] to-[#4ab1dd] text-[#fff] shadow font-semibold mt-5"
                        disabled={paying}
                        type="submit"
                      >
                        {paying ? "Processing..." : `Pay Securely ₹${formData.price}`}
                      </motion.button>
                    </form>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
