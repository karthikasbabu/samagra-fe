"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Clock, Mic, X, ArrowRight } from "lucide-react";
import styles from "./webinar.module.css";
import ChatbotPage from "../chatbot/page";
import WhatsAppButton from "../components/WhatsAppButton";
import Script from "next/script";

declare global {
  interface Window {
    Cashfree: new (options: { mode: "sandbox" | "production" }) => CashfreeInstance;
  }
}

interface CashfreeInstance {
  checkout(options: { paymentSessionId: string; redirectTarget?: "_self" | "_blank" }): Promise<unknown>;
}

interface Webinar {
  id: number;
  title: string;
  description: string;
  scheduledAt: string;
  speakerName?: string[] | string;
}

export default function WebinarListPage() {
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [selectedDateWebinar, setSelectedDateWebinar] = useState<Webinar | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedWebinar, setSelectedWebinar] = useState<Webinar | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState(1);
  const [paying, setPaying] = useState(false);
  const [cashfree, setCashfree] = useState<CashfreeInstance | null>(null);
  
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    company: "",
    date: "",
    location: "Online (Zoom Webinar)",
    price: "116.82", // ₹99 + 18% GST
  });

  // ✅ Load Cashfree SDK (v3)
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.onload = () => {
  if (typeof window !== "undefined" && "Cashfree" in window) {
    const cf = new window.Cashfree({ mode: "sandbox" });
    setCashfree(cf);
  }
};

    document.body.appendChild(script);
  }, []);

  // Fetch webinars
  useEffect(() => {
    async function fetchWebinars() {
      try {
        const res = await fetch(`${API_URL}/api/webinars?populate=*`);
        const data = await res.json();
        setWebinars(data.data || []);
      } catch (err) {
        console.error("Error fetching webinars:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchWebinars();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Handle Cashfree Payment (v3)
  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaying(true);

    try {
      const cleanAmount = parseFloat(formData.price.replace(/[^0-9.]/g, "")); // ₹99 -> 99

      // Step 1: Create Cashfree order via backend
      const res = await fetch("/api/book-webinar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          amount: cleanAmount,
        }),
      });

      const result = await res.json();
      console.log("Backend Cashfree Response:", result);

      const sessionId =
        result?.data?.payment_session_id || result?.payment_session_id;

      if (!sessionId) {
        alert("Failed to start payment. Please try again.");
        console.error("Cashfree Session Error:", result);
        return;
      }

      // Step 2: Make sure SDK loaded
      if (!cashfree) {
        alert("Cashfree SDK not loaded yet. Please try again in a few seconds.");
        return;
      }

      // Step 3: Open Cashfree Checkout
      const paymentResult = await cashfree.checkout({
        paymentSessionId: sessionId,
        redirectTarget: "_self", // same tab
      });

      console.log("✅ Payment result:", paymentResult);
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Something went wrong during payment.");
    } finally {
      setPaying(false);
    }
  };

  if (loading) return <p className="text-center py-20">Loading webinars...</p>;
  if (!webinars.length)
    return (
      <div className={styles.webinarpage}>
        <h2>No webinars found</h2>
      </div>
    );

  return (
    <>
      {/* ✅ Cashfree SDK */}
      <Script src="https://sdk.cashfree.com/js/v3/cashfree.js" strategy="beforeInteractive" />

      <Navbar />
      <div className={styles.webinarpage}>
        <section className={styles.hero}>
          <h1>Join Our Upcoming Webinars</h1>
          <p>
            Learn from experts, explore insights, and grow your skills — live and
            interactive.
          </p>
        </section>

        {/* Webinar Cards */}
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 py-10 justify-items-center">
          {webinars.map((w, index) => {
            const date = new Date(w.scheduledAt).toLocaleDateString("en-IN", {
              weekday: "short",
              month: "short",
              day: "numeric",
            });
            const time = new Date(w.scheduledAt).toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
            });

            const presenters: string[] =
              Array.isArray(w.speakerName) && w.speakerName.length > 0
                ? w.speakerName
                : typeof w.speakerName === "string"
                ? w.speakerName.split(",").map((n) => n.trim())
                : [];

            return (
              <motion.div
                key={w.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 0 25px rgba(255,255,255,0.25)",
                }}
                className={`${styles.presenterCard} relative text-center flex flex-col justify-between bg-gradient-to-br from-indigo-800/70 to-purple-700/40 rounded-2xl p-6 border border-white/10 backdrop-blur-md hover:border-white/30 transition-all duration-300`}
              >
                <motion.h3 className="text-2xl font-semibold mb-4 text-white drop-shadow-lg">
                  {w.title}
                </motion.h3>

                <p className="text-gray-200 mb-6 text-base leading-relaxed">
                  {w.description}
                </p>

                <div className="flex flex-col items-center justify-center gap-2 mb-6 text-white">
                  <div className="flex items-center gap-3">
                    <CalendarDays size={22} />
                    <span>{date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={22} />
                    <span>{time}</span>
                  </div>
                </div>

                {presenters.length > 0 && (
                  <div className="text-white mb-5">
                    <h4
                      className="font-bold text-lg mb-3 uppercase tracking-widest 
                      text-transparent bg-clip-text 
                      bg-gradient-to-r from-[#312af8] to-[#36cdff]"
                    >
                      Webinar Presenters
                    </h4>
                    {presenters.map((p, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-center gap-2 text-lg font-medium"
                      >
                        <Mic size={18} />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                )}

                <motion.button
                  onClick={() => {
                    setSelectedWebinar(w);
                    setShowModal(true);
                    setModalStep(1);
                  }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 font-semibold px-6 py-3 rounded-full bg-white text-[#04016C] border border-white/30"
                >
                  Register Now
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Registration Modal */}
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
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
              >
                <button
                  className={styles.closeBtn}
                  onClick={() => {
                    setShowModal(false);
                    setModalStep(1);
                  }}
                >
                  <X />
                </button>

                {modalStep === 1 && (
                  <>
                    <h2 className="text-2xl font-bold text-[#04016C] mb-3 text-center">
  {(selectedDateWebinar || selectedWebinar).title}
</h2>
<p className="text-gray-700 mb-6 text-center">
  {(selectedDateWebinar || selectedWebinar).description}
</p>


                    <form
                      className="flex flex-col items-center"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setModalStep(2);
                      }}
                    >
                      <label className="font-semibold text-gray-800 mb-2">
                        Select Date
                      </label>
                      <select
  name="date"
  required
  value={formData.date}
  onChange={(e) => {
    const selectedDate = e.target.value;
    setFormData({ ...formData, date: selectedDate });

    // Find the webinar matching this date
    const found = webinars.find(
      (w) =>
        new Date(w.scheduledAt).toLocaleDateString() === selectedDate
    );

    // Update the displayed webinar details
    if (found) {
      setSelectedDateWebinar(found);
    } else {
      setSelectedDateWebinar(selectedWebinar);
    }
  }}
  className="border border-gray-300 rounded-lg px-4 py-2 w-60 text-center mb-5"
>
  <option value="">Select a date</option>
  {webinars.map((w) => (
    <option
      key={w.id}
      value={new Date(w.scheduledAt).toLocaleDateString()}
    >
      {new Date(w.scheduledAt).toLocaleDateString()}
    </option>
  ))}
</select>

                      <h2 className="font-bold mt-2 text-lg text-[#04016C]">
                        PRICE TO ATTEND ₹99
                      </h2>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        type="submit"
                        className={styles.submitBtn}
                      >
                        Proceed to Checkout
                        <ArrowRight className={styles.arrowIcon} />
                      </motion.button>
                    </form>
                  </>
                )}

                {modalStep === 2 && (
                  <>
                    <h2>Enter Your Details</h2>
                    <form className={styles.modalForm} onSubmit={handlePayment}>
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                      />
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                      />
                      <label>Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                      />
                      <label>Designation</label>
                      <input
                        type="text"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                      />
                      <label>Company Name</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                      />

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        type="submit"
                        disabled={paying}
                        className={styles.submitBtn}
                      >
                        {paying
                          ? "Processing..."
                          : "Pay Securely ₹116.82 (incl. GST)"}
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
