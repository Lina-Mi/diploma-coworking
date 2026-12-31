import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getZones } from '../../api/zonesApi';
import { Loader, ZoneCard } from '../../components';
import coworking from '../../assets/Коворкинг.jpg';
import meeting1 from '../../assets/Переговорная №1.jpg';
import meeting2 from '../../assets/Переговорная №2.jpg';
import meeting3 from '../../assets/Переговорная №3.jpg';
import meeting4 from '../../assets/Переговорная №4.jpg';
import styles from './AdminZones.module.css';

const IMAGES = {
  'Коворкинг.jpg': coworking,
  'Переговорная №1.jpg': meeting1,
  'Переговорная №2.jpg': meeting2,
  'Переговорная №3.jpg': meeting3,
  'Переговорная №4.jpg': meeting4,
};

export const AdminZones = () => {
  const navigate = useNavigate();
  const [zones, setZones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getZones()
      .then((res) => setZones(res.data))
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <Loader />;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Управление: зоны</h1>

      <button
        className={styles.addButton}
        type="button"
        onClick={() => navigate('/admin/zone/create')}
      >
        Добавить
      </button>

      <div className={styles.zoneList}>
        {zones.map((zone) => (
          <ZoneCard
            key={zone._id}
            zone={zone}
            image={IMAGES[zone.image]}
            actionLabel="Редактировать"
           onAction={(z) => navigate(`/admin/zone/edit/${z._id}`)}
          />
        ))}
      </div>

      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
};