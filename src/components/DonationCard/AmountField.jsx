import { useState } from 'react';
import styles from './DonationCard.module.css';

// Props:
//   value    — поточне значення (string)
//   onChange — функція оновлення (string → void)
export default function AmountField({ value, onChange }) {
  const [focused, setFocused] = useState(false);

  const handleClear = () => onChange('');

  return (
    <div className={styles.fieldGroup}>
      <label className={styles.label} htmlFor="amount-input">
        СУМА
      </label>

      <div className={`${styles.amountWrapper} ${focused ? styles.amountWrapperFocused : ''}`}>
        <span className={styles.currency}>₴</span>

        <input
          id="amount-input"
          type="number"
          min="0"
          step="1"
          value={value}
          placeholder="0"
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={styles.amountInput}
        />

        {/* Кнопка очищення поля */}
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className={styles.clearBtn}
            aria-label="Очистити суму"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
