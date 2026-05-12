import { formatUAH } from '../../utils.js';
import styles from './Toast.module.css';

// Props:
//   amount — сума платежу (number)
//   method — метод оплати (string)
export default function Toast({ amount, method }) {
  return (
    <div className={styles.toast} role="status" aria-live="polite">
      {/* Галочка */}
      <div className={styles.icon} aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <span>
        Дякуємо! +{formatUAH(amount)} ₴ зараховано
        {method && <span className={styles.method}> · {method}</span>}
      </span>
    </div>
  );
}
