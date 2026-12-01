import styles from "./Footer.module.css";

// Calculated once, outside the component function
const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.brand}>Developer Profiles</p>
      <p>&copy; {currentYear} Developer Profiles. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
