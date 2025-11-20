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
          SPACE- An Ecosystem for global entrepreneurs, leaders
and innovators</h3>

        <p className={styles.spaceParagraph}>
          Join our Global community of entrepreneurs spanning
across 8+ countries, build to empower entrepreneurs
through shared learning and collective growth.
        </p>

       <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
  {/* Join Us Button */}

  <a
  href="https://chat.whatsapp.com/BvKq3O6aQNrJvojbGQYs8G"
  target="_blank"
  rel="noopener noreferrer"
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
    inline-block
  "
>
  Join Our Free WhatsApp Community
</a>

</div>
      </div>
    </section>
  );
}
