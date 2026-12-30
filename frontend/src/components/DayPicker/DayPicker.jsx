import styles from './DayPicker.module.css';

export const DayPicker = ({ days, selectedDate, onSelect }) => {
  return (
    <div className={styles.days}>
      {days.map((d) => (
        <button
          key={d.value}
          type="button"
          className={`${styles.day} ${selectedDate === d.value ? styles.active : ''}`}
          onClick={() => onSelect(d.value)}
        >
          <span className={styles.weekday}>{d.weekday}</span>
          <span className={styles.number}>{d.day}</span>
        </button>
      ))}
    </div>
  );
};