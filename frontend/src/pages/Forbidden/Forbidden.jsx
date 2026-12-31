import { useNavigate } from 'react-router-dom';
import { Button } from '../../components';
import styles from './Forbidden.module.css';
import error403 from '../../assets/403 Error Forbidden.svg';

export const Forbidden = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.main}>
      <img src={error403} className={styles.image} />
      <div className={styles.content}>
        <h1 className={styles.title}>Доступ запрещён</h1>
        <p className={styles.subtitle}>
          Доступ к запрашиваемой странице запрещён. У вашей учётной записи недостаточно прав.
        </p>
      </div>
      <Button type="button" onClick={() => navigate('/booking')}>
        Забронировать рабочее место
      </Button>
    </div>
  );
};
