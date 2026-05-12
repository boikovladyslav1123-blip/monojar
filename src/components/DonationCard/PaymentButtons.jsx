import styles from './DonationCard.module.css';

// Props:
//   onPay — функція (method: string → void)
export default function PaymentButtons({ onPay }) {
  return (
    <div className={styles.payGroup}>
      {/* Apple Pay */}
      <button
        type="button"
        onClick={() => onPay('Apple Pay')}
        className={`${styles.payBtn} ${styles.payBtnApple}`}
      >
        {/* SVG логотип Apple */}
        <svg width="18" height="18" viewBox="0 0 814 1000" fill="currentColor" aria-hidden="true">
          <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.3-158.4-112.7C46.5 707.8 0 553.8 0 405.8c0-229.9 149.2-351.4 296-351.4 78.4 0 143.4 51.7 192.3 51.7 46.9 0 120.3-55 210.5-55 33.9 0 136.2 3.1 210.5 128.8zm-274-181.3c36.1-43.6 61.9-104.4 61.9-165.2 0-8.3-.6-16.6-2-24.9-57.8 2.2-126.5 38.4-168.2 87.6-31.8 36.7-62.9 99.6-62.9 162.4 0 9.3 1.6 18.6 2.2 21.5 3.8.6 10 1.6 16.2 1.6 51.7 0 114.4-34.6 152.8-82.9z"/>
        </svg>
        Apple Pay
      </button>

      {/* Google Pay */}
      <button
        type="button"
        onClick={() => onPay('Google Pay')}
        className={`${styles.payBtn} ${styles.payBtnGoogle}`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Google Pay
      </button>

      {/* Оплата карткою */}
      <button
        type="button"
        onClick={() => onPay('Картка')}
        className={`${styles.payBtn} ${styles.payBtnCard}`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
          <line x1="1" y1="10" x2="23" y2="10"/>
        </svg>
        Оплатити карткою
      </button>
    </div>
  );
}
