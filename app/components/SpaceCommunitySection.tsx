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

       <form className="flex justify-center items-center gap-3 max-w-md mx-auto">
  <div className="relative flex-1">
    <img
      src="/images/mail-icon.svg"
      alt="email icon"
      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
    />
    <input
      type="email"
      placeholder="Your mail address"
      className="w-full rounded-full border border-[#EDEEF0] pl-12 pr-5 py-3 focus:outline-none text-gray-700 focus:ring-2 focus:ring-[#00B0EE] focus:border-[#00B0EE]"
    />
  </div>
  <button
    type="submit"
    className="rounded-full bg-[#00B0EE] hover:bg-[#003BB3] text-white px-6 py-3 shadow-md transition-all"
  >
    Join Us
  </button>
</form>


      </div>
    </section>
  );
}
