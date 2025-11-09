"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Clock, Mic, X, ArrowRight } from "lucide-react";
import styles from "./webinar.module.css";

// Define a minimal Webinar type instead of `any`
interface Webinar {
  id: number;
  title: string;
  description: string;
  scheduledAt: string;
  speakerName?: string[] | string;
}

export default function WebinarListPage() {
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedWebinar, setSelectedWebinar] = useState<Webinar | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    company: "",
    date: "",
    location: "Online (Zoom Webinar)",
    price: "₹99",
  });

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  // 🔹 Fetch webinars
  useEffect(() => {
    async function fetchWebinars() {
      try {
        const res = await fetch("http://localhost:1337/api/webinars?populate=*");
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

  // 🔹 Countdown
  useEffect(() => {
    if (!selectedWebinar?.scheduledAt) return;
    const target = new Date(selectedWebinar.scheduledAt);
    const interval = setInterval(() => {
      const diff = target.getTime() - Date.now();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          mins: Math.floor((diff / (1000 * 60)) % 60),
          secs: Math.floor((diff / 1000) % 60),
        });
      } else clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [selectedWebinar]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`🎉 Webinar booked successfully for ${formData.name}!`);
    setShowModal(false);
    setModalStep(1);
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
      <Navbar />
      <div className={styles.webinarpage}>
        {/* Hero section */}
        <section className={styles.hero}>
          <h1>Join Our Upcoming Webinars</h1>
          <p>Learn from experts, explore insights, and grow your skills — live and interactive.</p>
        </section>

        {/* Webinar grid */}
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
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 blur-lg"
                  transition={{ duration: 0.3 }}
                />

                <motion.div
                  className="relative z-10"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.15 },
                    },
                  }}
                >
                  <motion.h3
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="text-2xl font-semibold mb-4 text-white drop-shadow-lg"
                  >
                    {w.title}
                  </motion.h3>

                  <motion.p
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="text-gray-200 mb-6 text-base leading-relaxed"
                  >
                    {w.description}
                  </motion.p>

                  <motion.div
                    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                    className="flex flex-col items-center justify-center gap-2 mb-6"
                  >
                    <div className="flex items-center gap-3 text-white text-lg font-semibold">
                      <CalendarDays size={22} className="text-white" />
                      <span className="tracking-wide">{date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-white text-lg font-semibold">
                      <Clock size={22} className="text-white" />
                      <span>{time}</span>
                    </div>
                  </motion.div>

                  {presenters.length > 0 && (
                    <motion.div
                      variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                      className="text-white mb-5"
                    >
                      <h4
                        className="font-bold text-lg mb-3 uppercase tracking-widest 
  text-transparent bg-clip-text 
  bg-gradient-to-r from-[#312af8] to-[#36cdff]"
                      >
                        Webinar Presenters
                      </h4>
                      <div className="flex flex-col items-center justify-center gap-2">
                        {presenters.map((p, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center justify-center gap-2 text-lg font-medium"
                          >
                            <Mic size={18} className="text-white" />
                            <span className="text-white">{p}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>

                <motion.button
                  onClick={() => {
                    setSelectedWebinar(w);
                    setShowModal(true);
                    setModalStep(1);
                  }}
                  initial={{ color: "#04016C" }}
                  whileHover={{
                    scale: 1.08,
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.8) 100%)",
                    color: "#1a1a1a",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative mt-6 font-semibold px-6 py-3 rounded-full bg-white text-[#04016C] border border-white/30 backdrop-blur-md hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300"
                >
                  Register Now
                </motion.button>
              </motion.div>
            );
          })}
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
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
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
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#04016C] mb-3 text-center">
                      {selectedWebinar.title}
                    </h2>

                    <p className="text-base sm:text-lg text-gray-700 mb-6 leading-relaxed text-center px-4">
                      {selectedWebinar.description}
                    </p>

                    <div className="flex flex-col items-center justify-center mb-8">
                      <p className="text-sm flex items-center justify-center text-gray-700 mb-2">
                        <CalendarDays className="mr-2" />
                        {new Date(selectedWebinar.scheduledAt).toLocaleString("en-IN", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>

                    <form
                      className={`${styles.modalForm} flex flex-col items-center`}
                      onSubmit={(e) => {
                        e.preventDefault();
                        setModalStep(2);
                      }}
                    >
                      <label className="font-semibold text-gray-800 mb-2">Select Date</label>
                      <select
                        name="date"
                        required
                        value={formData.date}
                        onChange={(e) => {
                          const selectedDate = e.target.value;
                          setFormData({ ...formData, date: selectedDate });

                          const chosenWebinar = webinars.find(
                            (wb) =>
                              new Date(wb.scheduledAt).toLocaleDateString() === selectedDate
                          );
                          if (chosenWebinar) setSelectedWebinar(chosenWebinar);
                        }}
                        className="border border-gray-300 rounded-lg px-4 py-2 w-60 text-center focus:ring-2 focus:ring-indigo-400 mb-5"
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
                        whileTap={{ scale: 0.95 }}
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
                    <form className={styles.modalForm} onSubmit={handleSubmit}>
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
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className={styles.submitBtn}
                      >
                        Pay Securely ₹116.82 (incl. GST)
                      </motion.button>
                    </form>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </>
  );
}
