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
            <p className={styles.featureText}>15+ years experience</p>
            <Link href="/contact">
            <button className={styles.featureButton}>Talk to us</button>
            </Link>
          </div>

          <div className={styles.smallFeatureCard}>
            <div className={styles.smallfeatureIcon}>
              <Image src="/images/support-icon.svg" alt="Support Icon" width={48} height={48} />
            </div>
            <div className={styles.smallfeatureTextWrapper}>
              <h4 className={styles.smallfeatureTitle}>500+</h4>
              <p className={styles.smallfeatureText}>Entrepreneurs supported</p>
            </div>
          </div>
           <div className={`absolute -bottom-28 left-1/2 transform translate-x-5/6 ${styles.hideOnSmallerScreens}`}>
  <Image src="/images/businessgrowth-arrow2.svg" alt="Arrow" width={95} height={95} />
</div>

        </div>

        {/* Center Video */}
        <div className={styles.centerCard}>
          <video src="/images/home-video.mp4" controls className={styles.centerCardVideo} />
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
            <div className="m-0">
              <Image src="/images/message-icon.svg" alt="Message Icon" width={48} height={48} />
            </div>
            <h4 className={styles.featureTitle}>Best in the Field</h4>
          </div>

          <div className={styles.featureCardCenter}>
            <div className={styles.featureIcon}>
              <Image src="/images/plus-icon.svg" alt="Plus Icon" width={48} height={48} />
            </div>
            <h4 className={styles.featureTitle}>Proven Results</h4>
            <p className={styles.featureText}>Measurable growth & success stories</p>
            <Link href="/services">
            <button className={styles.featureButton}>View Services</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
