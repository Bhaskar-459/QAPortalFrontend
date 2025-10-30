import styles from '../Styles/FooterComponent.module.css';

const FooterComponent = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerMain}>
          <div className={styles.brand}>
            <h3>Q&A Platform</h3>
            <p>Your go-to platform for questions and answers</p>
          </div>
          <div className={styles.links}>
            <a>Privacy</a>
            <a>Terms</a>
            <a>Contact</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© {currentYear} Q&A Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterComponent;