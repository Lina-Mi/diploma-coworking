import { Link } from 'react-router-dom';
import { Logo, ProfileButton } from './components';
import styles from './Header.module.css';

export const Header = () => {
  return (
    <header className={styles.header}>
      <Logo />
      <Link to="/booking" className={styles.link}>
        Коворкинг
      </Link>
      <ProfileButton />
    </header>
  );
};