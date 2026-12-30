import styles from './TimePicker.module.css';

export const TimePicker = ({
  times,
  startTime,
  endTime,
  onStartChange,
  onEndChange,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.column}>
        <p className={styles.label}>Придете в</p>
        <div className={styles.list}>
          {times.map((t) => (
            <button
              key={t}
              type="button"
              className={`${styles.time} ${startTime === t ? styles.active : ''}`}
              onClick={() => onStartChange(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.column}>
        <p className={styles.label}>Уйдете в</p>
        <div className={styles.list}>
          {times.map((t) => (
            <button
              key={t}
              type="button"
              className={`${styles.time} ${endTime === t ? styles.active : ''}`}
              onClick={() => onEndChange(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};