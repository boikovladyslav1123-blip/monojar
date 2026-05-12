import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>m</div>
        <span className={styles.logoText}>monobank</span>
      </div>

      <div className={styles.secure}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 1a5 5 0 0 1 5 5v2h1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h1V6a5 5 0 0 1 5-5zm0 12a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm0-10a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3z" />
        </svg>
        Безпечно
      </div>
    </header>
  );
}
