"use client";
import React from "react";
import styles from '../../styles/Home.module.css';
import Image from "next/image";

export default function BusinessGrowthSection() {
  return (
    <section className={styles.businessGrowthSection}>
      <h2 className={styles.businessHeading}>
        Ready to Grow Your Business?
      </h2>
      <p className={styles.businessSubheading}>
        Unlock your true potential and discover a world of opportunities
        that align with your skills, interests, and aspirations
      </p>

      <div className="relative flex items-center justify-center w-full max-w-6xl">
        {/* Left Features */}
        <div className="absolute left-0 top-70 flex flex-col gap-6">
          <div className={styles.featureCard}>
           <div className={styles.featureIcon}>
  <Image
    src="/images/trusted-icon.svg"
    alt="Trusted Icon"
    width={48}
    height={48}
  />
</div>
            <h4 className={styles.featureTitle}>Trusted Experts</h4>
            <p className={styles.featureText}>15+ years experience</p>
            <button className={styles.featureButton}>Talk to us</button>
          </div>

          <div className={styles.smallFeatureCard}>
  <div className={styles.smallfeatureIcon}>
    <Image
      src="/images/support-icon.svg"
      alt="Support Icon"
      width={48}
      height={48}
    />
  </div>

  <div className={styles.smallfeatureTextWrapper}>
    <h4 className={styles.smallfeatureTitle}>500+</h4>
    <p className={styles.smallfeatureText}>Entrepreneurs supported</p>
  </div>
</div>

        </div>

        {/* Center Card */}
        <div className={styles.centerCard}>
          <video
            src="/images/home-video.mp4"
            controls
            className={styles.centerCardVideo}
          />
          <p className={styles.centerCardText}>SAMAGRA</p>
        </div>

        {/* Right Features */}
        <div className="absolute right-0 top-1/4 flex flex-col gap-6">
          <div className={`${styles.featurehorizontalCard} flex items-center gap-3`}>
  <div className="m-0">
    <Image
      src="/images/message-icon.svg"
      alt="Message Icon"
      width={48}
      height={48}
    />
  </div>
  <h4 className={styles.featureTitle}>Best in the Field</h4>
</div>

          <div className={styles.featureCardCenter}>
  <div className={styles.featureIcon}>
    <Image
      src="/images/plus-icon.svg"
      alt="Plus Icon"
      width={48}
      height={48}
    />
  </div>

  <h4 className={styles.featureTitle}>Proven Results</h4>
  <p className={styles.featureText}>Measurable growth & success stories</p>
  <button className={styles.featureButton}>View Services</button>
</div>

        </div>
      </div>
    </section>
  );
}
