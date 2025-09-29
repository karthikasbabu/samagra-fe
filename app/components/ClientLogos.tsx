import styles from '../../styles/Home.module.css';


const ClientLogos = () => {
  return (
    <section className={styles.clientLogos}>
      <h3>We are happy to work with incredible clients</h3>
      <p>Samagra's Business 360 helped us double our revenue in 1 year.</p>
      
      <div className="logos-container">
        <img src="/path-to-logo1.png" alt="Client 1" />
        <img src="/path-to-logo2.png" alt="Client 2" />
        <img src="/path-to-logo3.png" alt="Client 3" />
        <img src="/path-to-logo4.png" alt="Client 4" />
        <img src="/path-to-logo5.png" alt="Client 5" />
        {/* Add other logos here */}
      </div>
    </section>
  );
};

export default ClientLogos;
