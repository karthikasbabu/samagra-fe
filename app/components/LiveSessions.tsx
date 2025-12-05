"use client";

import Image from "next/image";
import styles from "../../styles/Home.module.css";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function LiveSessions() {
  return (
    <section className={styles.liveSessionsSection}>

      {/* ---- HEADING ---- */}
      <h2 className={styles.sectionHeading}>
        Join Our <br />
        <span className={styles.boldHeading}>Next Upcoming Program</span>
      </h2>

      <p className={styles.sectionSubtext}>
        Join the session for your company and boosts your <br /> business 10x!
      </p>

      {/* ---- BACKGROUND WAVE ---- */}
     {/* ---- BANNER CONTAINER ---- */}
<div className={styles.bannerOuterWrapper}>

  {/* Wave LEFT (bottom-left) */}
  <div className={styles.waveLeft}>
    <Image
      src="/images/upcoming-programs-bg-element.png"
      alt="Background Wave Left"
      width={700}
      height={600}
      className={styles.waveImg}
    />
  </div>

  {/* Wave RIGHT (top-right) */}
  <div className={styles.waveRight}>
    <Image
      src="/images/upcoming-programs-bg-element.png"
      alt="Background Wave Right"
      width={700}
      height={600}
      className={styles.waveImg}
    />
  </div>

  {/* Actual Banner Image */}
  <div className={styles.mainBannerWrapper}>
    <Image
      src="/images/upcoming-program-banner.jpg"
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
  <Link href="/webinar" className={styles.buttonLink}>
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
