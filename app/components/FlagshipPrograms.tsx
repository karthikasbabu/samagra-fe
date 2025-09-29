import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../../styles/Home.module.css';

const FlagshipPrograms = () => {
  return (
    <section className={styles.flagshipPrograms}>
      <h2 className={styles.flagshipHeading}>Our Flagship Programs</h2>
      <p className={styles.flagshipDescription}>Join the session for your company and boosts your business 10x!</p>

      <div className={styles.programsContainer}>
        <div className={styles.programCard}>
          <Image src="/images/flagship.jpg" className={styles.programImage} alt="Business 360" width={400} height={250} />
          <h3>Business 360</h3>
          <p>Comprehensive growth strategy for entrepreneurs.</p>
          <Link href="/business-360">
            <span className={styles.btn}>Learn More <span className={styles.arrow}>→</span></span>
          </Link>
        </div>

        <div className={styles.programCard}>
          <Image src="/images/flagship.jpg" className={styles.programImage} alt="ELH" width={400} height={250} />
          <h3>ELH (Entrepreneurial Leadership Hub)</h3>
          <p>Community & mentoring for future leaders.</p>
          <Link href="/elh">
            <span className={styles.btn}>Learn More <span className={styles.arrow}>→</span></span>
          </Link>
        </div>

        <div className={styles.programCard}>
          <Image src="/images/flagship.jpg" className={styles.programImage} alt="SPACE Community" width={400} height={250} />
          <h3>SPACE Community</h3>
          <p>A collaborative space for shared growth & learning.</p>
          <Link href="/space-community">
            <span className={styles.btn}>Learn More <span className={styles.arrow}>→</span></span>
          </Link>
        </div>

        <div className={styles.programCard}>
          <Image src="/images/flagship.jpg" className={styles.programImage} alt="Coaching & Consulting" width={400} height={250} />
          <h3>Coaching & Consulting</h3>
          <p>1:1 guidance for finance, HR & leadership challenges.</p>
          <Link href="/coaching-consulting">
            <span className={styles.btn}>Learn More <span className={styles.arrow}>→</span></span>
          </Link>
        </div>
      </div>

      <Link href="/all-services">
        <span className={styles.viewAll}>View All Services</span>
      </Link>
    </section>
  );
};

export default FlagshipPrograms;
