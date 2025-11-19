"use client";

import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight,CalendarDays  } from "lucide-react";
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

  // Load webinars
  useEffect(() => {
    async function loadWebinars() {
  try {
    const res = await fetch("/api/everwebinar/list");
    const data = await res.json();

    const webinarsWithSessions = await Promise.all(
      (data.webinars || []).map(async (webinar: any) => {
        try {
          const sRes = await fetch(`/api/everwebinar/sessions?webinar_id=${webinar.webinar_id}`);
          const sData = await sRes.json();

          const sessions = (sData.webinar?.schedules || []).map((s: any) => ({
            schedule: Number(s.schedule),
            date: s.date,
            comment: s.comment,
          }));

          return { ...webinar, sessions };
        } catch {
          return { ...webinar, sessions: [] };
        }
      })
    );

    setWebinars(webinarsWithSessions);
  } catch (err) {
    console.log(err);
  }

  setLoading(false);
}
    loadWebinars();
  }, []);

  // Load sessions
  const loadWebinarSessions = async (webinar: Webinar) => {
    setSessionsLoading(true);

    try {
      const res = await fetch(`/api/everwebinar/sessions?webinar_id=${webinar.webinar_id}`);
      const data = await res.json();

      const fee = data?.webinar?.registration_fee ?? 0;
      const currency = data?.webinar?.registration_currency ?? "INR";

      const sessions = Array.isArray(data?.webinar?.schedules)
        ? data.webinar.schedules.map((s: any) => ({
            schedule: Number(s.schedule),
            date: s.date,
            comment: s.comment,
          }))
        : [];

      setSelectedWebinar({
        ...webinar,
        sessions,
        registration_fee: fee,
        registration_currency: currency,
      });

      setFormData((prev) => ({ ...prev, price: String(fee), date: "" }));
    } catch (err) {
      console.log(err);
    }

    setSessionsLoading(false);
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
  // Convert "Every Monday, 8:30 PM" into an actual upcoming date
function getNextDateFromSchedule(text: string) {
  const parts = text.split(",");
  if (parts.length < 2) return text;

  const dayPart = parts[0].replace("Every ", "").trim();  // Monday
  const timePart = parts[1].trim();                      // 8:30 PM

  const weekdays: any = {
    Sunday: 0,
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
  };

  const targetDay = weekdays[dayPart];
  if (targetDay === undefined) return text;

  const now = new Date();
  const next = new Date();

  next.setHours(0, 0, 0, 0);

  // Find next weekday
  const currentDay = now.getDay();
  let addDays = targetDay - currentDay;
  if (addDays <= 0) addDays += 7; // next week

  next.setDate(now.getDate() + addDays);

  // Apply time
  const timeMatch = timePart.match(/(\d+):(\d+)\s?(AM|PM)/i);
  if (timeMatch) {
    let hour = parseInt(timeMatch[1], 10);
    const minute = parseInt(timeMatch[2], 10);
    const ampm = timeMatch[3].toUpperCase();

    if (ampm === "PM" && hour !== 12) hour += 12;
    if (ampm === "AM" && hour === 12) hour = 0;

    next.setHours(hour, minute);
  }

  return next.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}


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

      {/* Show next sessions - beautifully formatted */}
    
{/* Show next actual session dates */}
{/* Show REAL dated sessions */}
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
        <p key={index} className="text-gray-200 items-left text-left justify-left text-sm ml-1">
          • {formatted} — {session.comment}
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

                        {/* EXTRA SPACE */}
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
