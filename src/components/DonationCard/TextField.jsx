import { useState } from 'react';
import styles from './DonationCard.module.css';

// Props:
//   label       — підпис над полем
//   value       — значення (string)
//   onChange    — функція оновлення (string → void)
//   placeholder — текст-підказка
//   id          — id для зв'язки label і input
export default function TextField({ label, value, onChange, placeholder, id }) {
  const [focused, setFocused] = useState(false);

  return (
    <div className={styles.fieldGroup}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`${styles.textInput} ${focused ? styles.textInputFocused : ''}`}
      />
    </div>
  );
}
