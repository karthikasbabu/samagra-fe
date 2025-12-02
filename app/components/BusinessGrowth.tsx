"use client";
import React from "react";
import Link from "next/link";
import styles from '../../styles/Home.module.css';
import Image from "next/image";

export default function BusinessGrowthSection() {
  return (
    <section className={`${styles.businessGrowthSection} bg-white`}>
      <h2 className={`${styles.businessHeading} text-black`}>
        Ready to Grow Your Business?
      </h2>
      <p className={styles.businessSubheading}>
        Unlock your true potential and discover a world of opportunities
        that align with your skills, interests, and aspirations
      </p>

      <div className={styles.wrapper}>
        {/* Left Features */}
        <div className={styles.leftFeatureCard}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Image src="/images/trusted-icon.svg" alt="Trusted Icon" width={48} height={48} />
            </div>
            <h4 className={styles.featureTitle}>Trusted Experts</h4>
            <p className={styles.featureText}>32+ years of Expertise</p>
            <Link href="/contact">
            <button className={styles.featureButton} aria-label="Talk to us">Talk to us</button>
            </Link>
          </div>

          <div className={styles.smallFeatureCard}>
            <div className={styles.smallfeatureIcon}>
              <Image src="/images/support-icon.svg" alt="Support Icon" width={48} height={48} />
            </div>
            <div className={styles.smallfeatureTextWrapper}>
              <h4 className={styles.smallfeatureTitle}>2,00,000+</h4>
              <p className={styles.smallfeatureText}>Entrepreneurs transformed</p>
            </div>
          </div>
           <div className={`absolute -bottom-28 left-1/2 transform translate-x-5/6 ${styles.hideOnSmallerScreens}`}>
  <Image src="/images/businessgrowth-arrow2.svg" alt="Arrow" width={95} height={95} />
</div>

        </div>

        {/* Center Video */}
        <div className={styles.centerCard}>
          <video src="/videos/home-video.mp4" controls className={styles.centerCardVideo} />
          <p className={styles.centerCardText}>SAMAGRA</p>
        </div>

        {/* Right Features */}
        <div className={styles.rightFeatureCard}>
        <div className={`absolute -top-26 right-0 transform -translate-x-21/9 ${styles.hideOnSmallerScreens}`}>
  <Image
    src="/images/businessgrowth-arrow1.svg"
    alt="Arrow"
    width={95}
    height={95}
  />
</div>

         <div className={styles.featurehorizontalCard}>
  {/* Optional icon on the left */}
  <div className="m-0">
    <Image src="/images/message-icon.svg" alt="Message Icon" width={48} height={48} />
  </div>

  {/* Text content stacked */}
  <div className={styles.textContainer}>
    <h4 className={styles.featureTitle}>Helping 500+</h4>
    <p className={styles.featureText2}>SMEs grow stronger every year</p>
  </div>
</div>


          <div className={styles.featureCardCenter}>
            <div className={styles.featureIcon}>
              <Image src="/images/plus-icon.svg" alt="Plus Icon" width={48} height={48} />
            </div>
            <h4 className={styles.featureTitle}>Proven Results</h4>
            <p className={styles.featureText}>Leaders in Business Transformation </p>
            <Link href="/services" aria-label="View Services">
            <button className={styles.featureButton}>View Services</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
