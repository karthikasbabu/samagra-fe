import styles from '../../styles/Home.module.css';


const ClientLogos = () => {
  return (
    <section className={styles.clientLogos}>
      <h3>We are happy to work with incredible clients</h3>
      <p>Samagra&apos;s Business 360 helped us double our revenue in 1 year.</p>

      <div className={styles.logosContainer}>
  {/* Row 1 - 8 logos */}
  <div className={styles.logoRow}>
    <img src="/images/clients/AGTE-01.png" alt="Client 1" />
    <img src="/images/clients/Al Maraghi-01.png" alt="Client 2" />
    <img src="/images/clients/Alzico-01.png" alt="Client 3" />
    <img src="/images/clients/Best Bakery-01.png" alt="Client 4" />
    <img src="/images/clients/Cigma-01.png" alt="Client 5" />
    <img src="/images/clients/Danat Group-01.png" alt="Client 6" />
    <img src="/images/clients/Diaz Invest-01.png" alt="Client 7" />
    <img
  src="/images/clients/Essar-01.png"
  alt="Client 8"
/>

  </div>

  {/* Row 2 - 7 logos */}
  <div className={styles.logoRow}>
    <img src="/images/clients/Greentech-01.png" alt="Client 9" />
    <img src="/images/clients/Kabani-01.png" alt="Client 10" />
    <img src="/images/clients/Kallat-01.png" alt="Client 11" />
    <img src="/images/clients/Lakshya-01.png" alt="Client 12" />
    <img src="/images/clients/Ma_din Polytechnic College-01.png" alt="Client 13" />
    <img src="/images/clients/Mother_s-01.png" alt="Client 14" />
    <img src="/images/clients/Navio-01.png" alt="Client 15" />
  </div>

  {/* Row 3 - 6 logos */}
  <div className={styles.logoRow}>
    <img src="/images/clients/Parambadan-01.png" alt="Client 17" />
    <img src="/images/clients/Pradeep-01.png" alt="Client 18" />
    <img src="/images/clients/Silver Line-01.png" alt="Client 19" />
    <img src="/images/clients/Toughie-01.png" alt="Client 20" />
    <img src="/images/clients/Univend-01.png" alt="Client 21" />
  </div>
</div>

    </section>
  );
};

export default ClientLogos;
