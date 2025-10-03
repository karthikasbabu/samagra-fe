import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../../styles/Home.module.css';
import { ArrowUpRight } from "lucide-react"

const FlagshipPrograms = () => {
  return (
    <section className={styles.flagshipPrograms}>
      <h2 className={styles.flagshipHeading}>Our Flagship Programs</h2>
      <p className={styles.flagshipDescription}>Join the session for your company and boosts your business 10x!</p>

      <div className={styles.programsContainer}>
  <div className={styles.programCard}>
    <h3 className={styles.programTitle}>Business 360</h3>
    <Image src="/images/flagship.jpg" className={styles.programImage} alt="Business 360" width={400} height={250} />
    <p>Comprehensive growth strategy for entrepreneurs.</p>
    <Link href="/business-360">
      <span className={styles.btn}>Learn More  <div className={styles.arrowCircle}>
      <ArrowUpRight className={styles.arrowIcon} />
    </div></span>
    </Link>
  </div>

  <div className={styles.programCard}>
    <h3 className={styles.programTitle}>ELH (Entrepreneurial Leadership Hub)</h3>
    <Image src="/images/flagship.jpg" className={styles.programImage} alt="ELH" width={400} height={250} />
    <p>Community & mentoring for future leaders.</p>
    <Link href="/elh">
      <span className={styles.btn}>Learn More  <div className={styles.arrowCircle}>
      <ArrowUpRight className={styles.arrowIcon} />
    </div></span>
    </Link>
  </div>

  <div className={styles.programCard}>
    <h3 className={styles.programTitle}>SPACE Community</h3>
    <Image src="/images/flagship.jpg" className={styles.programImage} alt="SPACE Community" width={400} height={250} />
    <p>A collaborative space for shared growth & learning.</p>
    <Link href="/space-community">
      <span className={styles.btn}>Learn More  <div className={styles.arrowCircle}>
      <ArrowUpRight className={styles.arrowIcon} />
    </div></span>
    </Link>
  </div>

  <div className={styles.programCard}>
    <h3 className={styles.programTitle}>Coaching & Consulting</h3>
    <Image src="/images/flagship.jpg" className={styles.programImage} alt="Coaching & Consulting" width={400} height={250} />
    <p>1:1 guidance for finance, HR & leadership challenges.</p>
    <Link href="/coaching-consulting">
      <span className={styles.btn}>Learn More  <div className={styles.arrowCircle}>
      <ArrowUpRight className={styles.arrowIcon} />
    </div></span>
    </Link>
  </div>
</div>


     <div className={styles.viewAllContainer}>
  <Link href="/all-services">
    <span className={styles.viewAll}>
      View All Services
      <div className={styles.viewAllArrowCircle}>
        <ArrowUpRight className={styles.viewAllArrowIcon} />
      </div>
    </span>
  </Link>
</div>



    </section>
  );
};

export default FlagshipPrograms;
