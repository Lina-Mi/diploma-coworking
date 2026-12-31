import styles from './Modal.module.css';

export const Modal = ({ text, type = 'error', onClose }) => {
  if (!text) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={`${styles.modal} ${type === 'error' ? styles.error : styles.success}`}
        onClick={(e) => e.stopPropagation()}
      >
        <p className={styles.text}>{text}</p>
        <button className={styles.button} onClick={onClose}>
          ОК
        </button>
      </div>
    </div>
  );
};