"use client";
import React from "react";
import styles from '../../styles/Home.module.css'

export default function SpaceCommunitySection() {
  return (
    <section className={styles.spaceSection}>
      {/* Background glow */}
      <div className={styles.spaceBackground}></div>

      {/* Content */}
      <div className={styles.spaceContent}>
        <h3 className={styles.spaceHeading}>
          The Space Community – a hub for <br />
          entrepreneurs, leaders, and innovators
        </h3>

        <p className={styles.spaceParagraph}>
          Connect with entrepreneurs, share knowledge, and grow together in a
          supportive ecosystem designed for collaboration and success.
        </p>

       <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
  {/* Email Input Box */}
  <form
    className="w-full sm:w-auto flex items-center px-4 py-3"
    style={{
      borderRadius: "56px",
      border: "1px solid var(--Neutral-30, #EDEDED)",
      background: "var(--Neutral-10, #FFF)",
      boxShadow: "8px 8px 56px 0 rgba(0, 0, 0, 0.05)",
      width: "100%",
      maxWidth: "420px",
    }}
  >
    <div className="relative w-full">
      <img
        src="/images/mail-icon.svg"
        alt="email icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
      />
      <input
        type="email"
        placeholder="Your mail address"
        className="w-full h-6 rounded-full border-none pl-12 pr-5 py-2.5 focus:outline-none text-gray-700 bg-transparent"
      />
    </div>
  </form>

  {/* Join Us Button */}
  <button
    type="submit"
    className="rounded-full bg-[#00B0EE] hover:bg-[#003BB3] text-white px-8 py-3 shadow-md transition-all whitespace-nowrap"
  >
    Join Us
  </button>
</div>


      </div>
    </section>
  );
}
