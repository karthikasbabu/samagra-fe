import styles from '../../styles/Home.module.css';
import Image from "next/image";


const ClientLogos = () => {
  return (
    <section className={styles.clientLogos}>
      <h3>We are happy to work with incredible clients</h3>
      <p>Samagra&apos;s Business 360 helped us double our revenue in 1 year.</p>

      <div className={styles.logosContainer}>
  {/* Row 1 - 8 logos */}
  <div className={styles.logoRow}>
    <Image 
  src="/images/clients/AGTE-01.png"
  alt="Client 1"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image 
  src="/images/clients/Al Maraghi-01.png"
  alt="Client 2"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image 
  src="/images/clients/Alzico-01.png"
  alt="Client 3"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image 
  src="/images/clients/Best Bakery-01.png"
  alt="Client 4"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image 
  src="/images/clients/Cigma-01.png"
  alt="Client 5"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image 
  src="/images/clients/Danat Group-01.png"
  alt="Client 6"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image 
  src="/images/clients/Diaz Invest-01.png"
  alt="Client 7"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Essar-01.png"
  alt="Client 8"
  width={150}
  height={80}
  loading="lazy"
/>

  </div>

  {/* Row 2 - 7 logos */}
  <div className={styles.logoRow}>
    <Image
  src="/images/clients/Greentech-01.png"
  alt="Client 9"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Kabani-01.png"
  alt="Client 10"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Kallat-01.png"
  alt="Client 11"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Lakshya-01.png"
  alt="Client 12"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Ma_din Polytechnic College-01.png"
  alt="Client 13"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Mother_s-01.png"
  alt="Client 14"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Navio-01.png"
  alt="Client 15"
  width={150}
  height={80}
  loading="lazy"
/>
  </div>

  {/* Row 3 - 6 logos */}
  <div className={styles.logoRow}>
    <Image
  src="/images/clients/Parambadan-01.png"
  alt="Client 17"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Pradeep-01.png"
  alt="Client 18"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Silver Line-01.png"
  alt="Client 19"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Toughie-01.png"
  alt="Client 20"
  width={150}
  height={80}
  loading="lazy"
/>
    <Image
  src="/images/clients/Univend-01.png"
  alt="Client 21"
  width={150}
  height={80}
  loading="lazy"
/>
  </div>
  
</div>

    </section>
  );
};

export default ClientLogos;
