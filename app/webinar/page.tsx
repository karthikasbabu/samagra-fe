"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, X, ArrowRight } from "lucide-react";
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
    price: "",   // ← dynamic price stored here
  });

  // Load Cashfree
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.onload = () => {
      if ("Cashfree" in window) {
        setCashfree(new window.Cashfree({ mode: "sandbox" }));
      }
    };
    document.body.appendChild(script);
  }, []);

  // Load initial webinars (list only, no sessions)
  useEffect(() => {
    async function loadWebinars() {
      try {
        const res = await fetch("/api/everwebinar/list");
        const data = await res.json();
        setWebinars(data?.webinars || []);
      } catch (err) {
        console.log("Error loading webinars:", err);
      }
      setLoading(false);
    }
    loadWebinars();
  }, []);

  // Load webinar sessions + pricing
  const loadWebinarSessions = async (webinar: Webinar) => {
    setSessionsLoading(true);

    try {
      const res = await fetch(`/api/everwebinar/sessions?webinar_id=${webinar.webinar_id}`);
      const data = await res.json();

      const fee = data?.webinar?.registration_fee ?? 0;
      const currency = data?.webinar?.registration_currency ?? "INR";

      const gst = fee * 0.18;
      const total = (fee + gst).toFixed(2);

      // Update sessions
      const sessions = Array.isArray(data?.webinar?.schedules)
        ? data.webinar.schedules.map((s: any) => ({
            schedule: Number(s.schedule),
            date: s.date || "",
            comment: s.comment || "",
          }))
        : [];

      setSelectedWebinar({
        ...webinar,
        sessions,
        registration_fee: fee,
        registration_currency: currency,
      });

      // Set dynamic price
      setFormData((prev) => ({
        ...prev,
         price: String(fee),         // NO GST, NO CHANGES
  date: "",
      }));
    } catch (e) {
      console.log("Session load error:", e);
    }

    setSessionsLoading(false);
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Final Payment
  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaying(true);

    try {
      // 1️⃣ Register on EverWebinar
      const regRes = await fetch("/api/everwebinar/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          webinarId: selectedWebinar?.webinar_id,
          scheduleId: parseInt(formData.date, 10),
        }),
      });

      const regData = await regRes.json();
      console.log("Register Response:", regData);

      if (regData.status !== "success") {
        alert("EverWebinar registration failed.");
        setPaying(false);
        return;
      }

      // 2️⃣ Create Cashfree order
      const payRes = await fetch("/api/book-webinar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          amount: Number(formData.price),
        }),
      });

      const payData = await payRes.json();
      console.log("💳 Cashfree Response:", payData);

      const sessionId = payData?.payment_session_id;
      if (!sessionId) {
        alert("Cashfree session ID missing!");
        setPaying(false);
        return;
      }

      if (!cashfree) {
        alert("Cashfree SDK not loaded.");
        setPaying(false);
        return;
      }

      // 3️⃣ Start payment
      await cashfree.checkout({
        paymentSessionId: sessionId,
        redirectTarget: "_self",
      });
    } catch (err) {
      console.error("❌ Payment error:", err);
      alert("Payment failed.");
    }

    setPaying(false);
  };

  if (loading) return <p className="text-center py-20">Loading webinars...</p>;

  return (
    <>
      <Navbar />

      <div className={styles.webinarpage}>
        <section className={styles.hero}>
          <h1>Join Our Upcoming Webinars</h1>
          <p>Learn from experts, explore insights, and grow your skills.</p>
        </section>

        {/* WEBINAR CARDS */}
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 py-10 justify-items-center">
          {webinars.map((w, index) => (
            <motion.div
              key={w.webinar_id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`${styles.presenterCard} bg-gradient-to-br from-indigo-800/70 to-purple-700/40`}
            >
              <h3 className="text-2xl text-white font-semibold mb-4">{w.title}</h3>
              <p className="text-gray-200 mb-6">{w.description}</p>

              <motion.button
                onClick={() => {
                  setSelectedWebinar(null);
                  setFormData((p) => ({ ...p, date: "" }));
                  setModalStep(1);
                  loadWebinarSessions(w);
                  setShowModal(true);
                }}
                className="mt-6 px-6 py-3 rounded-full bg-white text-[#04016C] font-semibold"
              >
                Register Now
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* MODAL */}
        <AnimatePresence>
          {showModal && selectedWebinar && (
            <motion.div className={styles.modalBackdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.div className={styles.modalContent}>
                <button className={styles.closeBtn} onClick={() => setShowModal(false)}>
                  <X />
                </button>

                {/* STEP 1 - Select Session */}
                {modalStep === 1 && (
                  <>
                    <h2 className="text-2xl font-bold text-[#04016C]">{selectedWebinar.title}</h2>
                    <p className="text-gray-700">{selectedWebinar.description}</p>

                    {sessionsLoading ? (
                      <p className="text-center py-4">Loading sessions...</p>
                    ) : (
                      <form
                        className="flex flex-col items-center"
                        onSubmit={(e) => {
                          e.preventDefault();
                          setModalStep(2);
                        }}
                      >
                        <label className="font-semibold mt-2">Select Session</label>

                        <select
                          name="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="border rounded-lg px-4 py-2 mt-2"
                        >
                          <option value="">Select a session</option>

                          {selectedWebinar.sessions.map((s, index) => (
                            <option key={`${s.schedule}_${index}`} value={String(s.schedule)}>
                              {s.date} {s.comment ? `— ${s.comment}` : ""}
                            </option>
                          ))}
                        </select>

                        <motion.button className={styles.submitBtn} type="submit">
                          Proceed to Checkout <ArrowRight />
                        </motion.button>
                      </form>
                    )}
                  </>
                )}

                {/* STEP 2 - User Details */}
                {modalStep === 2 && (
                  <>
                    <h2 className="text-2xl font-bold text-[#04016C]">Enter Your Details</h2>

                    <p className="mb-2 font-semibold text-green-700">
                      Price: ₹{formData.price}
                    </p>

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

                      <motion.button type="submit" disabled={paying} className={styles.submitBtn}>
                        {paying
  ? "Processing..."
  : `Pay Securely ${selectedWebinar?.registration_currency === "INR" ? "₹" : ""}${formData.price}`
}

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
