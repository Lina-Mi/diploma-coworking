import { useNavigate } from 'react-router-dom';
import { useRedux } from '../../../../store/useRedux';
import styles from './ProfileButton.module.css';
import userIcon from '../../../../assets/profile.svg';

export const ProfileButton = () => {
  const user = useRedux();
  const navigate = useNavigate();

  const handleClick = () => {
    if (user.id) {
      navigate('/profile');
    } else {
      navigate('/login');
    }
  };

  return (
    <button className={styles.profileButton} onClick={handleClick}>
      <img src={userIcon} alt="Профиль" className={styles.icon} />
       {user.id && <span className={styles.name}>{user.login}</span>}
    </button>
  );
};