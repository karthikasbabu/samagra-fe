import styles from '../../styles/Home.module.css';


const ClientLogos = () => {
  return (
    <section className={styles.clientLogos}>
      <h3>We are happy to work with incredible clients</h3>
      <p>Samagra&apos;s Business 360 helped us double our revenue in 1 year.</p>

      <div className={styles.logosContainer}>
  {/* Row 1 - 8 logos */}
  <div className={styles.logoRow}>
    <img src="/images/client1.png" alt="Client 1" />
    <img src="/images/client2.svg" alt="Client 2" />
    <img src="/images/client3.svg" alt="Client 3" />
    <img src="/images/client4.svg" alt="Client 4" />
    <img src="/images/client5.png" alt="Client 5" />
    <img src="/images/client6.svg" alt="Client 6" />
    <img src="/images/client7.png" alt="Client 7" />
    <img
  src="/images/client8.svg"
  alt="Client 8"
  className="w-12 h-12 filter hue-rotate-[90deg] brightness-0 saturate-100"
/>

  </div>

  {/* Row 2 - 7 logos */}
  <div className={styles.logoRow}>
    <img src="/images/client9.png" alt="Client 9" />
    <img src="/images/client10.svg" alt="Client 10" />
    <img src="/images/client11.svg" alt="Client 11" />
    <img src="/images/client12.png" alt="Client 12" />
    <img src="/images/client13.svg" alt="Client 13" />
    <img src="/images/client14.svg" alt="Client 14" />
    <img src="/images/client15.png" alt="Client 15" />
  </div>

  {/* Row 3 - 6 logos */}
  <div className={styles.logoRow}>
     <img
  src="/images/client16.svg"
  alt="Client 16"
  className="w-12 h-12 filter hue-rotate-[90deg] brightness-0 saturate-100"
/>
    <img src="/images/client2.svg" alt="Client 17" />
    <img src="/images/client6.svg" alt="Client 18" />
    <img src="/images/client4.svg" alt="Client 19" />
    <img src="/images/client9.png" alt="Client 20" />
    <img src="/images/client10.svg" alt="Client 21" />
  </div>
</div>

    </section>
  );
};

export default ClientLogos;
