import { Link } from 'react-router-dom';
import styles from './Footer.module.css';
import FooterIcon from '../../assets/LogoFooter.svg';

export const Footer = () => (
  <footer className={styles.footer}>
    <Link to="/" className={styles.logo}>
      <img src={FooterIcon} alt="Точка Времени" className={styles.icon} />
    </Link>
    <div className={styles.info}>
      <span>Адрес: г. Санкт-Петербург, ул. Рабочая, 21</span>
      <span>Контакты: +7 (812) 123-45-67 info@pointintime.ru</span>
      <span>Часы работы: Пн-Вс: 10:00 - 22:00</span>
    </div>
  </footer>
);
