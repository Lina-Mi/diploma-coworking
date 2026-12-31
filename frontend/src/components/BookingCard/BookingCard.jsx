import styles from './BookingCard.module.css';
import clockIcon from '../../assets/Time picker Black.svg';
import dotIcon from '../../assets/Ellipse Dark.svg';

export const BookingCard = ({ booking, onCancel }) => {
  const statusLabel = {
    active: 'Активна',
    completed: 'Завершена',
    cancelled: 'Отменена',
  }[booking.status] || 'Активна';

  const isActive = booking.status === 'active';

  return (
    <div className={styles.card}>
      <h3 className={styles.name}>{booking.zoneName || booking.zoneId?.name}</h3>
      <div className={styles.infoRow}>
        <span className={styles.info}>
          <img src={clockIcon} className={styles.icon} />
          {booking.date}, {booking.startTime}–{booking.endTime}
        </span>
         <span className={styles.status}>
          <img src={dotIcon} className={styles.dot} />
          {statusLabel}
        </span>
      </div>

      {isActive && (
        <button className={styles.button} onClick={() => onCancel(booking._id)}>
          Отменить запись
        </button>
      )}
    </div>
  );
};