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
    <h3 className={styles.programTitle}>SPACE Community</h3>
    <Image src="/images/space-img.jpg" className={styles.programImage} alt="SPACE Community" width={400} height={250} />
    <p>Our Global, Premium, Growth-oriented Community of Entrepreneurs.</p>
    <Link href="/services/space-community" aria-label="Learn more about SPACE Community">
      <span className={styles.btn}>Learn More  <div className={styles.arrowCircle}>
      <ArrowUpRight className={styles.arrowIcon} />
    </div></span>
    </Link>
  </div>

    <div className={styles.programCard}>
    <h3 className={styles.programTitle}>ELH (Entrepreneurial Learning Hub)</h3>
    <Image src="/images/elh-img.jpg" className={styles.programImage} alt="ELH" width={400} height={250} />
    <p>The Ultimate Learning Community for All Entrepreneurs.</p>
    <Link href="/services/samagra-elh" aria-label="Learn more about ELH">
      <span className={styles.btn}>Learn More  <div className={styles.arrowCircle}>
      <ArrowUpRight className={styles.arrowIcon} />
    </div></span>
    </Link>
  </div>

  <div className={styles.programCard}>
    <h3 className={styles.programTitle}>Business 360</h3>
    <Image src="/images/flagship1.jpg" className={styles.programImage} alt="Business 360" width={400} height={250} />
    <p>A Mini MBA Program for Entrepreneurs.</p>
    <Link href="/services/business-360" aria-label="Learn more about Business 360">
      <span className={styles.btn}>Learn More  <div className={styles.arrowCircle}>
      <ArrowUpRight className={styles.arrowIcon} />
    </div></span>
    </Link>
  </div>

  <div className={styles.programCard}>
    <h3 className={styles.programTitle}>Dedicated Business consultation</h3>
    <Image src="/images/flagship4.jpg" className={styles.programImage} alt="Dedicated Business consultation" width={400} height={250} />
    <p>Customized Strategies for Next Level Business Growth.</p>
    <Link href="/services/coaching-consulting" aria-label="Learn more about Dedicated Business consultation">
      <span className={styles.btn}>Learn More  <div className={styles.arrowCircle}>
      <ArrowUpRight className={styles.arrowIcon} />
    </div></span>
    </Link>
  </div>
</div>


     <div className={styles.viewAllContainer}>
  <Link href="/services" aria-label="View All Services">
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
