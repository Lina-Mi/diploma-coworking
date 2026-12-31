import { useNavigate } from 'react-router-dom';
import { Button } from '../../components';
import styles from './NotFound.module.css';
import error404 from '../../assets/Error 404.svg';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.main}>
      <img src={error404} className={styles.image} />
      <div className={styles.content}>
      <h1 className={styles.title}>Страница не найдена</h1>
      <p className={styles.subtitle}>
        Такой страницы не существует. Возможно, ссылка была удалена или введена с ошибкой.
      </p>

      </div>
      <Button type="button" onClick={() => navigate('/booking')}>
        Забронировать рабочее место
      </Button>
    </div>
  );
};

