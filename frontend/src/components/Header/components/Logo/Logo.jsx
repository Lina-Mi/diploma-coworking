import { Link } from 'react-router-dom';
import styles from './Logo.module.css';
import LogoIcon from '../../../../assets/Logo.svg';

export const Logo = () => (
 <Link to="/" className={styles.logo}>
    <img src={LogoIcon} alt="Точка Времени" className={styles.icon} />
  </Link>
);