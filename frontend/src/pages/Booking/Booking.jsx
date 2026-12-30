import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getZones } from '../../api/zonesApi';
import { addBooking } from '../../api/bookingsApi';
import { Loader, Button, ZoneCard, DayPicker, TimePicker } from '../../components';
import coworking from '../../assets/Коворкинг.jpg';
import meeting1 from '../../assets/Переговорная №1.jpg';
import meeting2 from '../../assets/Переговорная №2.jpg';
import meeting3 from '../../assets/Переговорная №3.jpg';
import meeting4 from '../../assets/Переговорная №4.jpg';
import { store } from '../../store/store';
import styles from './Booking.module.css';

const TIMES = [
  '10:00', '11:00', '12:00', '13:00', '14:00', '15:00',
  '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00',
];

const IMAGES = {
  'Коворкинг.jpg': coworking,
  'Переговорная №1.jpg': meeting1,
  'Переговорная №2.jpg': meeting2,
  'Переговорная №3.jpg': meeting3,
  'Переговорная №4.jpg': meeting4,
};

const getNextDays = () => {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      value: d.toISOString().slice(0, 10),
      day: d.getDate(),
      weekday: d.toLocaleDateString('ru', { weekday: 'short' }),
    });
  }
  return days;
};

export const Booking = () => {
  const navigate = useNavigate();
  const user = store.getState().user;

  const [zones, setZones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedZone, setSelectedZone] = useState(null);
  const [date, setDate] = useState(getNextDays()[0].value);
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('11:00');
  const [error, setError] = useState('');

  const days = getNextDays();

  useEffect(() => {
    getZones()
      .then((res) => setZones(res.data))
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleBook = async () => {
    if (!user.id) {
      navigate('/login');
      return;
    }
    if (!selectedZone) {
      setError('Выберите помещение');
      return;
    }

    try {
      setError('');
      await addBooking({
        zoneId: selectedZone._id,
        date,
        startTime,
        endTime,
      });
      navigate('/profile');
    } catch (err) {
      setError(err || 'Ошибка при бронировании');
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Бронирования помещений</h1>

      <div className={styles.content}>
        <div>
          <h2>Выберите помещение</h2>
          <div className={styles.zonesColumn}>
          <div className={styles.zoneList}>
            {zones.map((zone) => (
              <ZoneCard
                key={zone._id}
                zone={zone}
                image={IMAGES[zone.image]}
                isSelected={selectedZone?._id === zone._id}
                onAction={(z) => setSelectedZone(z)}
              />
            ))}
          </div>
          </div>
        </div>

        <div className={styles.right}>
          <h2>Выберите дату</h2>
          <DayPicker days={days} selectedDate={date} onSelect={setDate} />

          <h2>Выберите время</h2>
          <TimePicker
            times={TIMES}
            startTime={startTime}
            endTime={endTime}
            onStartChange={setStartTime}
            onEndChange={setEndTime}
          />
        </div>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <Button className={styles.bookButton} type="button" onClick={handleBook}>
        Забронировать
      </Button>
    </div>
  );
};