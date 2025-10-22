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
  {/* Join Us Button */}
 <button
  type="submit"
  className="
    rounded-full 
    bg-[#00B0EE] 
    hover:bg-[#003BB3] 
    text-white 
    shadow-md 
    transition-all 
    text-base 
    font-medium 
    px-8 
    py-3 
    sm:px-10 
    sm:py-4 
    sm:text-lg 
    w-auto 
    max-w-full 
    text-center 
    break-words 
    whitespace-normal 
    leading-snug
  "
>
  Join Our Free WhatsApp Community
</button>


</div>
      </div>
    </section>
  );
}
