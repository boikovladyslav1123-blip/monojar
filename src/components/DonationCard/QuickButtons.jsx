import styles from './DonationCard.module.css';

const QUICK_AMOUNTS = [100, 500, 1000];

// Props:
//   onAdd — функція (number → void), додає суму до поточного значення
export default function QuickButtons({ onAdd }) {
  return (
    <div className={styles.quickGroup} role="group" aria-label="Швидкий вибір суми">
      {QUICK_AMOUNTS.map((amount) => (
        <button
          key={amount}
          type="button"
          onClick={() => onAdd(amount)}
          className={styles.quickBtn}
        >
          +{amount}
        </button>
      ))}
    </div>
  );
}
