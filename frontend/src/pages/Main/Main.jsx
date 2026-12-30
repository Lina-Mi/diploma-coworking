import { useNavigate } from 'react-router-dom';
import { Button } from '../../components';
import styles from './Main.module.css';
import Photo from '../../assets/Background.png';

export const Main = () => {
  const navigate = useNavigate();

  return (
    <section className={styles.main}>
      <img src={Photo} className={styles.background} />
      <div className={styles.content}>
        <h1 className={styles.title}>Точка Времени</h1>
        <p className={styles.subtitle}>Коворкинг - для молодежи</p>
        <Button
          type="button"
          onClick={() => navigate('/booking')}
        >
          Забронировать рабочее место
        </Button>
      </div>
    </section>
  );
};