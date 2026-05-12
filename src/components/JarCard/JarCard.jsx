import { formatUAH, pluralDonors } from '../../utils.js';
import JarSvg from './JarSvg.jsx';
import ProgressBar from './ProgressBar.jsx';
import styles from './JarCard.module.css';

// Props:
//   collected   — зібрана сума (number)
//   goal        — ціль збору (number)
//   donorsCount — кількість донатерів (number)
export default function JarCard({ collected, goal, donorsCount }) {
  const percent = goal > 0 ? (collected / goal) * 100 : 0;

  return (
    <section className={styles.card} aria-label="Інформація про банку">
      <div className={styles.top}>
        {/* SVG-анімація банки */}
        <JarSvg percent={percent} />

        <div className={styles.info}>
          {/* Власник банки */}
          <div className={styles.owner}>
            <div className={styles.avatar} aria-hidden="true">ВБ</div>
            <div>
              <p className={styles.ownerName}>Владислав Бойко</p>
              <p className={styles.ownerMeta}>КТ-23 · ekreative</p>
            </div>
          </div>

          {/* Назва банки */}
          <h1 className={styles.title}>Банка для донату</h1>

          {/* Опис */}
          <p className={styles.description}>
            Збираємо кошти на добру справу. Кожна гривня має значення — дякуємо за вашу підтримку!
          </p>
        </div>
      </div>

      {/* Прогрес-бар */}
      <ProgressBar percent={percent} />

      {/* Статистика: сума + кількість донатерів */}
      <div className={styles.stats}>
        <div className={styles.amounts}>
          <span className={styles.collected}>{formatUAH(collected)} ₴</span>
          <span className={styles.goal}>із {formatUAH(goal)} ₴</span>
        </div>
        <span className={styles.donors}>{pluralDonors(donorsCount)}</span>
      </div>
    </section>
  );
}
