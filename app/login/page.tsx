"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import styles from "../../styles/auth.module.css";

export default function LoginPage() {
  const [formData, setFormData] = useState({ identifier: "", password: "" }); // identifier = email or phone
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors: { identifier?: string; password?: string } = {};
    if (!formData.identifier) newErrors.identifier = "Email or phone is required";
    else {
      const emailRegex = /\S+@\S+\.\S+/;
      const phoneRegex = /^\d{10}$/; // simple 10-digit validation
      if (!emailRegex.test(formData.identifier) && !phoneRegex.test(formData.identifier)) {
        newErrors.identifier = "Enter a valid email or 10-digit phone number";
      }
    }

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";

    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) setErrors(validationErrors);
    else {
      setErrors({});
      console.log("Login data:", formData);
      // TODO: call backend API
    }
  };

  return (
    <>
      <Navbar />
      <motion.div
        className={styles.authContainer}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className={styles.title}>Login</h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="identifier">Email or Phone</label>
            <input
              type="text"
              name="identifier"
              id="identifier"
              value={formData.identifier}
              onChange={handleChange}
            />
            {errors.identifier && <p className={styles.error}>{errors.identifier}</p>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <p className={styles.error}>{errors.password}</p>}

            {/* Forgot Password Link */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-right mt-2"
            >
              <a
                href="/forgot-password"
                className="text-[#00B2FF] text-sm font-medium hover:underline transition"
              >
                Forgot Password?
              </a>
            </motion.div>
          </div>

          <motion.button
            type="submit"
            className={styles.submitButton}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>

          <p className={styles.switchText}>
            Don&apos;t have an account? <a href="/register">Register here</a>
          </p>
        </form>
      </motion.div>
      <Footer />
    </>
  );
}
