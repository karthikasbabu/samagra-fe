"use client";

import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { motion } from "framer-motion"; // 👈 Import framer-motion
import styles from "./contact.module.css";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatbotPage from "../chatbot/page";
import FloatingAssessmentCTA from "../components/FloatingAssessmentCTA";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
  const scriptId = "recaptcha-script";

  // Avoid loading twice
  if (document.getElementById(scriptId)) return;

  const script = document.createElement("script");
  script.id = scriptId;
  script.src = `https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`;
  script.async = true;
  script.defer = true;

  document.head.appendChild(script);

  return () => {
    // Optional: remove script on unmount
    document.getElementById(scriptId)?.remove();
  };
}, []);

const getRecaptchaToken = async (): Promise<string> => {
  if (typeof window === "undefined") {
    throw new Error("Not in browser");
  }

  // Wait until grecaptcha exists
  await new Promise<void>((resolve, reject) => {
    const start = Date.now();
    const interval = setInterval(() => {
      if (window.grecaptcha) {
        clearInterval(interval);
        resolve();
      }
      if (Date.now() - start > 5000) {
        clearInterval(interval);
        reject(new Error("reCAPTCHA failed to load"));
      }
    }, 50);
  });

  // Ensure client is ready
  await new Promise<void>((resolve) =>
    window.grecaptcha.ready(resolve)
  );

  // 🔥 Generate token JUST-IN-TIME
  return window.grecaptcha.execute(
    process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!,
    { action: "contact_form" }
  );
};



  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Phone number is invalid";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setErrors({});
  setSubmitted(false);

  try {
    const token = await getRecaptchaToken();

    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        recaptchaToken: token,
      }),
    });

    if (res.ok) {
      setSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } else {
      const err = await res.json();
      alert(err.error || "Failed to send email");
    }
  } catch (error) {
    console.error(error);
    alert("Spam protection failed. Please try again.");
  }
};


  return (
    <>
      <Navbar />
      <motion.main
  className={styles.contactContainer}
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
>

        <motion.h1
          className={styles.contactTitle}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Contact Us
        </motion.h1>

        <div className={styles.contactWrapper}>
          {/* Left: Contact Details */}
          <motion.div
            className={styles.contactDetails}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.detailCard}>
              <h3 className={styles.detailTitle}>Address</h3>
              <p className={styles.detailText}>
                Samagra Progressive Learning Solutions Pvt Ltd<br />
                C.C. 56/367E1, Second floor, Illy&apos;s Arcade,<br />
                Parampithara Cross Road, Panampilly Nagar,<br />
                Cochin - 682036
              </p>
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.detailTitle}>Contact Numbers</h3>
              <p className={styles.detailText}>+91 9288021551</p>
              <p className={styles.detailText}>+91 0484 3510610</p>
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.detailTitle}>Email</h3>
              <p className={styles.detailText}>info@samagralearning.com</p>
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.detailTitle}>Working Hours</h3>
              <p className={styles.detailText}>Monday - Friday : 9:30 AM - 05:30 PM</p>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            className={styles.contactForm}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {submitted && <p className={styles.success}>Your message has been sent!</p>}

            <div className={styles.formGroup}>
              <label htmlFor="firstName" className={styles.label}>First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                className={styles.inputField}
                value={formData.firstName}
                onChange={handleChange}
              />
              {errors.firstName && <p className={styles.error}>{errors.firstName}</p>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="lastName" className={styles.label}>Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                className={styles.inputField}
                value={formData.lastName}
                onChange={handleChange}
              />
              {errors.lastName && <p className={styles.error}>{errors.lastName}</p>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className={styles.inputField}
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <p className={styles.error}>{errors.email}</p>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phone" className={styles.label}>Phone Number</label>
              <input
                type="text"
                id="phone"
                name="phone"
                className={styles.inputField}
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <p className={styles.error}>{errors.phone}</p>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>Message</label>
              <textarea
                id="message"
                name="message"
                className={styles.inputField}
                rows={5}
                value={formData.message}
                onChange={handleChange}
              />
              {errors.message && <p className={styles.error}>{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              className={styles.submitButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
    
      </motion.main>

      {/* Google Maps Embed */}
      <motion.div
        className={styles.mapContainer}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.379878012248!2d76.2943412!3d9.9571111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08734651133b11%3A0x16af4dbaa90f132c!2sSamagra%20Progressive%20Learning%20Solutions%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1696893825460!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Samagra Location"
        ></iframe>
      </motion.div>
      <FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      { submitted && (
        <div className={styles.popupOverlay}>
          <div className={styles.popupBox}>
            <p> Team Samagra will be in touch with you shortly</p>
            <button className={styles.popupButton} onClick={()=> setSubmitted(false)}>
              OK
            </button>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}
