import styles from '../../styles/Home.module.css';


const ClientLogos = () => {
  return (
    <section className={styles.clientLogos}>
      <h3>We are happy to work with incredible clients</h3>
      <p>Samagra's Business 360 helped us double our revenue in 1 year.</p>

      <div className={styles.logosContainer}>
  {/* Row 1 - 8 logos */}
  <div className={styles.logoRow}>
    <img src="/images/client1.png" alt="Client 1" />
    <img src="/images/client2.svg" alt="Client 2" />
    <img src="/images/client1.png" alt="Client 3" />
    <img src="/images/client2.svg" alt="Client 4" />
    <img src="/images/client1.png" alt="Client 5" />
    <img src="/images/client2.svg" alt="Client 6" />
    <img src="/images/client1.png" alt="Client 7" />
    <img src="/images/client2.svg" alt="Client 8" />
  </div>

  {/* Row 2 - 7 logos */}
  <div className={styles.logoRow}>
    <img src="/images/client1.png" alt="Client 9" />
    <img src="/images/client2.svg" alt="Client 10" />
    <img src="/images/client1.png" alt="Client 11" />
    <img src="/images/client2.svg" alt="Client 12" />
    <img src="/images/client1.png" alt="Client 13" />
    <img src="/images/client2.svg" alt="Client 14" />
    <img src="/images/client1.png" alt="Client 15" />
  </div>

  {/* Row 3 - 6 logos */}
  <div className={styles.logoRow}>
    <img src="/images/client2.svg" alt="Client 16" />
    <img src="/images/client1.png" alt="Client 17" />
    <img src="/images/client2.svg" alt="Client 18" />
    <img src="/images/client1.png" alt="Client 19" />
    <img src="/images/client2.svg" alt="Client 20" />
    <img src="/images/client1.png" alt="Client 21" />
  </div>
</div>

    </section>
  );
};

export default ClientLogos;
