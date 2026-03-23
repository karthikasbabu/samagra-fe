"use client";

import Image from "next/image";
import styles from "../../styles/Home.module.css";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function LiveSessions() {

  const banners = [
    "/images/upcoming-program-banner-2.jpeg",
    "/images/upcoming-program-banner.jpeg"
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % banners.length);
    }, 4000); // change slide every 4s

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.liveSessionsSection}>

      {/* ---- HEADING ---- */}
      <h2 className={styles.sectionHeading}>
        Join Our <br />
        <span className={styles.boldHeading}>Upcoming Program</span>
      </h2>

      <p className={styles.sectionSubtext}>
        Your next level begins with this decision.
      </p>

      <div className={styles.bannerOuterWrapper}>

        {/* Wave LEFT */}
        <div className={styles.waveLeft}>
          <Image
            src="/images/upcoming-programs-bg-element.png"
            alt="Background Wave Left"
            width={700}
            height={600}
            className={styles.waveImg}
          />
        </div>

        {/* Wave RIGHT */}
        <div className={styles.waveRight}>
          <Image
            src="/images/upcoming-programs-bg-element.png"
            alt="Background Wave Right"
            width={700}
            height={600}
            className={styles.waveImg}
          />
        </div>

        {/* ✅ CAROUSEL BANNER */}
        <div className={styles.mainBannerWrapper}>
          <Image
            key={banners[current]}
            src={banners[current]}
            alt="Upcoming Program Banner"
            width={1400}
            height={600}
            className={styles.mainBannerImage}
            priority
          />
        </div>

      </div>

      {/* ---- BUTTON ---- */}
      <div className={styles.buttonWrapper}>
        <Link href="/contact" className={styles.buttonLink}>
          <button className={styles.learnMoreButton}>
            <span className={styles.buttonText}>Enquiry</span>
            <span className={styles.iconCircle}>
              <ArrowUpRight className={styles.arrowIcon} />
            </span>
          </button>
        </Link>
      </div>

    </section>
  );
}