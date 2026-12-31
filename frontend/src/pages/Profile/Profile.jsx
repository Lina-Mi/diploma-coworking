import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyBookings } from '../../api/bookingsApi';
import { deleteBooking } from '../../api/bookingsApi';
import { Loader, BookingCard, Button } from '../../components';
import { useRedux } from '../../store/useRedux';
import { store } from '../../store/store';
import styles from './Profile.module.css';

export const Profile = () => {
  const navigate = useNavigate();
  const user = useRedux();

  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyBookings()
      .then((res) => setBookings(res.data))
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleCancel = async (id) => {
    try {
      await deleteBooking(id);
      setBookings((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      setError(err || 'Ошибка при отмене');
    }
  };

  const handleLogout = () => {
    store.dispatch({ type: 'LOGOUT' });
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (isLoading) return <Loader />;

  const coworking = bookings.filter((b) => b.zoneId?.type === 'desk');
  const meeting = bookings.filter((b) => b.zoneId?.type === 'meeting_room');

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Личный кабинет</h1>
      <div className={styles.userName}>{user.login}</div>

      <div className={styles.columns}>
        <div className={styles.column}>
          <h2>Брони в коворкинг</h2>
          {coworking.length === 0 ? (
            <div className={styles.empty}>
              <p>Нет записей в коворкинг</p>
              <button onClick={() => navigate('/booking')}>Забронировать рабочее место</button>
            </div>
          ) : (
            coworking.map((b) => (
              <BookingCard key={b._id} booking={b} onCancel={handleCancel} />
            ))
          )}
        </div>

        <div className={styles.column}>
          <h2>Брони помещений</h2>
          {meeting.length === 0 ? (
            <div className={styles.empty}>
              <p>Нет бронирований помещений</p>
              <button onClick={() => navigate('/booking')}>Забронировать помещение</button>
            </div>
          ) : (
            meeting.map((b) => (
              <BookingCard key={b._id} booking={b} onCancel={handleCancel} />
            ))
          )}
        </div>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.logoutWrap}>
         <Button type="button" onClick={handleLogout}>
            Выйти из аккаунта
         </Button>
      </div>
    </div>
  );
};