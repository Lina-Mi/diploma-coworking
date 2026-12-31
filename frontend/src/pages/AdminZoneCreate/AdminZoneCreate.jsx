import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { addZone } from '../../api/zonesApi';
import peopleIcon from '../../assets/people.svg';
import dotIcon from '../../assets/Ellipse.svg';
import coworking from '../../assets/Коворкинг.jpg';
import styles from './AdminZoneCreate.module.css';

export const AdminZoneCreate = () => {
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    type: 'desk',
    capacity: '',
    maxDuration: '',
    status: 'available',
    image: coworking,
  });
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name) {
      setError('Выберите название зала');
      return;
    }

    addZone(form)
      .then(() => navigate('/admin/zones'))
      .catch((err) => setError(err));
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Управление: создание</h1>

      <button
        className={styles.zonesButton}
        type="button"
        onClick={() => navigate('/admin/zones')}
      >
        Зоны
      </button>

      <form className={styles.cardWrap} onSubmit={handleSubmit}>
        <div className={styles.card}>
          <img
            src={form.image}
            alt="Зона"
            className={styles.image}
            onDoubleClick={() => fileRef.current?.click()}
            title="Дважды кликните, чтобы загрузить фото с компьютера"
          />
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />

          <input
            type="text"
            className={styles.nameInput}
            placeholder="Название зала"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />

          <select
            className={styles.typeSelect}
            value={form.type}
            onChange={(e) => handleChange('type', e.target.value)}
          >
            <option value="desk">Тип зала: Рабочее место</option>
            <option value="meeting_room">Тип зала: Переговорная</option>
          </select>

          <div className={styles.row}>
            <img src={peopleIcon} className={styles.icon} />
            <input
              type="number"
              className={styles.smallInput}
              placeholder="Места"
              value={form.capacity}
              onChange={(e) => handleChange('capacity', e.target.value)}
            />
            <span>мест</span>
          </div>

          <div className={styles.row}>
            <img src={dotIcon} className={styles.dotIcon} />
            <select
              className={styles.statusSelect}
              value={form.status}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              <option value="available">Свободна</option>
              <option value="blocked">Заблокирована</option>
            </select>
          </div>

          {form.type === 'meeting_room' && (
            <div className={styles.row}>
              <span>до</span>
              <input
                type="number"
                className={styles.smallInput}
                placeholder="Часы"
                value={form.maxDuration}
                onChange={(e) => handleChange('maxDuration', e.target.value)}
              />
              <span>часов</span>
            </div>
          )}

          <button className={styles.button} type="submit">
            Добавить
          </button>

          {error && <p className={styles.error}>{error}</p>}
        </div>
      </form>
    </div>
  );
};