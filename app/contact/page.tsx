"use client";

import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState, ChangeEvent, FormEvent } from "react";
import styles from "./contact.module.css";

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      setSubmitted(true);
      console.log("Form submitted", formData);
      // TODO: send formData to backend API
      setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "" });
    }
  };

  return (
    <>
      <Navbar />

      <div className={styles.contactContainer}>
        <h1 className={styles.title}>Contact Us</h1>

        <div className={styles.contactWrapper}>
          {/* Left: Contact Details */}
          <div className={styles.contactDetails}>
            <div className={styles.detailCard}>
              <h3 className={styles.detailTitle}>Address</h3>
              <p className={styles.detailText}>Samagra progressive learning solutions pvt ltd C.C. 56/367E1, Second floor, Illy's Arcade, Parampithara Cross Road, Panampilly Nagar,
Cochin-682036</p>
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.detailTitle}>Contact Numbers</h3>
              <p className={styles.detailText}>+91 9656123000</p>
              <p className={styles.detailText}> 0484 3510610</p>
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.detailTitle}>Email</h3>
              <p className={styles.detailText}>info@samagralearning.com</p>
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.detailTitle}>Working Hours</h3>
              <p className={styles.detailText}>Monday - Friday : 9:30AM - 05:30PM</p>
            
            </div>
          </div>

          {/* Right: Contact Form */}
          <form className={styles.contactForm} onSubmit={handleSubmit}>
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

            <button type="submit" className={styles.submitButton}>Send Message</button>
          </form>
        </div>
      </div>

      {/* Google Maps Embed */}
<div className={styles.mapContainer}>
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
</div>
      <Footer />
    </>
  );
}
