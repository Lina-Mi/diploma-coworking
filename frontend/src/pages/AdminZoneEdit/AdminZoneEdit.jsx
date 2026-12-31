import { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getZone, editZone, deleteZone } from '../../api/zonesApi';
import { Loader } from '../../components';
import clockIcon from '../../assets/Time picker.svg';
import peopleIcon from '../../assets/people.svg';
import dotIcon from '../../assets/Ellipse.svg';
import coworking from '../../assets/Коворкинг.jpg';
import meeting1 from '../../assets/Переговорная №1.jpg';
import meeting2 from '../../assets/Переговорная №2.jpg';
import meeting3 from '../../assets/Переговорная №3.jpg';
import meeting4 from '../../assets/Переговорная №4.jpg';
import styles from './AdminZoneEdit.module.css';

const IMAGES = {
  'Коворкинг.jpg': coworking,
  'Переговорная №1.jpg': meeting1,
  'Переговорная №2.jpg': meeting2,
  'Переговорная №3.jpg': meeting3,
  'Переговорная №4.jpg': meeting4,
};

export const AdminZoneEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [zone, setZone] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getZone(id)
      .then((res) => {
        console.log('ZONE FROM API:', res);
        setZone(res.data ? res.data : res);
      })
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleFieldChange = (field, value) => {
    setZone((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setZone((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    editZone(id, zone)
      .then(() => navigate('/admin/zones'))
      .catch((err) => setError(err));
  };

  const handleDelete = () => {
    if (!window.confirm('Удалить зону?')) return;
    deleteZone(id)
      .then(() => navigate('/admin/zones'))
      .catch((err) => setError(err));
  };

  if (isLoading) return <Loader />;
  if (error) return <p className={styles.error}>{error}</p>;
  if (!zone) return <p className={styles.error}>Зона не найдена</p>;

  const imageSrc = zone.image?.startsWith('data:')
    ? zone.image
    : IMAGES[zone.image] || zone.image;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Управление: редактирование</h1>

      <button
        className={styles.zonesButton}
        type="button"
        onClick={() => navigate('/admin/zones')}
      >
        Зоны
      </button>

      <div className={styles.cardWrap}>
        <div className={styles.card}>
          <img
            src={imageSrc}
            alt={zone.name}
            className={styles.image}
            onDoubleClick={() => fileRef.current?.click()}
            title="Дважды кликните, чтобы изменить фото"
          />
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />

          <input
            className={styles.nameInput}
            value={zone.name || ''}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            placeholder="Название"
          />

          <select
            className={styles.select}
            value={zone.type || 'desk'}
            onChange={(e) => handleFieldChange('type', e.target.value)}
          >
            <option value="desk">Рабочее место</option>
            <option value="meeting_room">Переговорная</option>
          </select>

          {zone.type === 'meeting_room' && (
            <p className={styles.duration}>
              <img src={clockIcon} className={styles.icon} />
              до
              <input
                type="number"
                className={styles.smallInput}
                value={zone.maxDuration || ''}
                onChange={(e) => handleFieldChange('maxDuration', Number(e.target.value))}
              />
              -х часов
            </p>
          )}

          <p className={styles.capacity}>
            <img src={peopleIcon} className={styles.icon} />
            {zone.type === 'desk' ? '' : 'до'}
            <input
              type="number"
              className={styles.smallInput}
              value={zone.capacity || ''}
              onChange={(e) => handleFieldChange('capacity', Number(e.target.value))}
            />
            {zone.type === 'desk' ? 'мест' : 'чел'}
          </p>

          <p className={styles.status}>
            <img src={dotIcon} className={styles.dot} />
            <select
              className={styles.selectInline}
              value={zone.status || 'available'}
              onChange={(e) => handleFieldChange('status', e.target.value)}
            >
              <option value="available">Свободна</option>
              <option value="blocked">Заблокирована</option>
            </select>
          </p>

          <div className={styles.actions}>
            <button className={styles.button} onClick={handleSave}>
              Добавить
            </button>
            <button className={styles.button} onClick={handleDelete}>
              Удалить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};