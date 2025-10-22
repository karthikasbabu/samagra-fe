"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Mail, User, MapPin, Clock, X, ArrowRight } from "lucide-react";
import styles from "./webinar.module.css";

export default function WebinarBookingPage() {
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
  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState(1);

  const webinarDate = new Date("2025-11-10T18:00:00");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = webinarDate.getTime() - now;
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          mins: Math.floor((distance / (1000 * 60)) % 60),
          secs: Math.floor((distance / 1000) % 60),
        });
      } else clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`🎉 Webinar booked successfully for ${formData.name}!`);
    setShowModal(false);
    setModalStep(1);
  };

  return (
    <>
      <Navbar />
      <div className={styles.webinarpage}
      >
        {/* Background Shapes */}
        <motion.div className={styles.shape1} />
        <motion.div className={styles.shape2} />

        {/* Hero Section */}
        <motion.div
          className={styles.hero}
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Samagra - Your real learning partner</h1>
          <p>
            Samagra Progressive Learning Solutions Private Ltd is the brainchild of Madhu Bhaskaran, a renowned Business Strategist and HRD trainer. We aim to create a sense of total revamping in the lives of entrepreneurs by crafting world-class products and programs that help them elevate their life and business.
          </p>

          <section className={styles.eventInfo}>
             <div className={styles.infoBox}>
              <CalendarDays /> <span>Tuesday</span>
            </div>
            <div className={styles.infoBox}>
              <CalendarDays /> <span>November 10, 2025</span>
            </div>
            <div className={styles.infoBox}>
              <Clock /> <span>6:00 PM</span>
            </div>
          </section>

          {/* Countdown Timer */}
          <div className={styles.timerBox}>
            <div><span>{timeLeft.days}</span><p>Days</p></div>
            <div><span>{timeLeft.hours}</span><p>Hours</p></div>
            <div><span>{timeLeft.mins}</span><p>Minutes</p></div>
            <div><span>{timeLeft.secs}</span><p>Seconds</p></div>
          </div>

          <motion.button
            onClick={() => setShowModal(true)}
            className={styles.registerBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register Now
          </motion.button>
        </motion.div>

        {/* About Section */}
        <section className={styles.about}>
          <h2>About the Webinar</h2>
          <p>
            This interactive webinar brings together industry experts and creative thinkers 
            to discuss the future of technology, user experience, and digital marketing. 
            Gain practical insights and learn how to stay ahead in this fast-evolving landscape.
          </p>
        </section>

        {/* Why Attend */}
        <section className={styles.needSection}>
          <h2>Why Attend?</h2>
          <ul>
            <li> Learn directly from experienced professionals.</li>
            <li> Discover real-world case studies and trends.</li>
            <li> Network with innovators and thought leaders.</li>
            <li> Get tools and insights to future-proof your career.</li>
          </ul>
        </section>

        {/* Presenters */}
        <section className={styles.presenterSection}>
          <h2>Meet the Speakers</h2>
          <div className={styles.presenterGrid}>
            <div className={styles.presenterCard}>
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Presenter 1" />
              <h3>John Smith</h3>
              <p>AI & Cloud Engineer, Microsoft</p>
            </div>
            <div className={styles.presenterCard}>
              <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Presenter 2" />
              <h3>Emma Johnson</h3>
              <p>Lead UX Designer, Figma</p>
            </div>
            <div className={styles.presenterCard}>
              <img src="https://randomuser.me/api/portraits/men/18.jpg" alt="Presenter 3" />
              <h3>Michael Lee</h3>
              <p>Full Stack Developer, Google</p>
            </div>
          </div>
        </section>

        {/* Modal Form */}
        <AnimatePresence>
          {showModal && (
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
                <button className={styles.closeBtn} onClick={() => { setShowModal(false); setModalStep(1); }}>
                  <X />
                </button>

                {/* Step 1: Select Date */}
                {modalStep === 1 && (
                  <>
                    <h2>Register for the Webinar</h2>
                    <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); setModalStep(2); }}>
                      <label>Select Date</label>
                      <select name="date" required value={formData.date} onChange={handleChange}>
                        <option value="">Select a date</option>
                        <option value="Tuesday, October 21 2025, 11:30 AM">Tuesday, October 21 2025, 11:30 AM</option>
                        <option value="Tuesday, October 21 2025, 8:30 PM">Tuesday, October 21 2025, 8:30 PM</option>
                        <option value="Wednesday, October 22 2025, 10:30 AM">Wednesday, October 22 2025, 10:30 AM</option>
                        <option value="Thursday, October 23 2025, 11:30 AM">Thursday, October 23 2025, 11:30 AM</option>
                      </select>

                      <h2><strong>PRICE TO ATTEND ₹99</strong></h2>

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

                {/* Step 2: User Details + Payment */}
                {modalStep === 2 && (
                  <>
                    <h2>Enter Your Details</h2>
                    <form className={styles.modalForm} onSubmit={handleSubmit}>
                      <label>Full Name</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange} />

                      <label>Email Address</label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange} />

                      <label>Phone</label>
                      <input type="tel" name="phone" required value={formData.phone || ""} onChange={handleChange} />

                      <label>Designation</label>
                      <input type="text" name="designation" value={formData.designation || ""} onChange={handleChange} />

                      <label>Company Name</label>
                      <input type="text" name="company" value={formData.company || ""} onChange={handleChange} />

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
