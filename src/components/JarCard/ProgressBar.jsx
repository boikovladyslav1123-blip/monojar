import styles from './ProgressBar.module.css';

// Props: percent (0–100)
export default function ProgressBar({ percent }) {
  const clamped = Math.min(Math.max(percent, 0), 100);

  return (
    <div className={styles.track} role="progressbar" aria-valuenow={Math.round(clamped)} aria-valuemin="0" aria-valuemax="100">
      <div
        className={styles.fill}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
