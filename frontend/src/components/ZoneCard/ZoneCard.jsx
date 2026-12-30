import styles from './ZoneCard.module.css';
import clockIcon from '../../assets/Time picker.svg';  
import peopleIcon from '../../assets/people.svg';
import dotIcon from '../../assets/Ellipse.svg';

export const ZoneCard = ({ zone, image, onAction, actionLabel = 'Выбрать', isSelected = false }) => {
  return (
    <div className={`${styles.card} ${isSelected ? styles.selected : ''}`}>
      <img src={image} className={styles.image} />
      <h3 className={styles.name}>{zone.name}</h3>

      {zone.type === 'desk' ? (
        <p className={styles.subtitle}>Рабочее место</p>
      ) : (
        <p className={styles.duration}>
          <img src={clockIcon} className={styles.icon} />
          до {zone.maxDuration}-х часов
        </p>
      )}

      <p className={styles.capacity}>
        <img src={peopleIcon}  className={styles.icon} />
        {zone.type === 'desk' ? `${zone.capacity} мест` : `до ${zone.capacity} чел`}
      </p>

      <p className={styles.status}>
        <img src={dotIcon}  className={styles.dot} />
        {zone.status === 'available' ? 'Свободна' : 'Заблокирована'}
      </p>

      <button className={styles.button} onClick={() => onAction(zone)}>
        {actionLabel}
      </button>
    </div>
  );
};