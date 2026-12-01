import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <span className={styles.badge}>CS-301L · Lab 11</span>
        <h1 className={styles.title}>Developer Profiles</h1>
        <p className={styles.subtitle}>
          Meet the team: their skills, experience level and availability.
        </p>
      </div>
    </header>
  );
}

export default Header;
