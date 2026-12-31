import { useEffect, useState } from 'react';
import { getBookings, editBookingStatus, deleteBooking,} from '../../api/bookingsApi';
import styles from './AdminBookings.module.css';

const STATUS_LABEL = {
    active: 'Активна',
    completed: 'Завершена',
    cancelled: 'Отменена',
};

export const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        getBookings()
            .then((res) => setBookings(res.data))
            .catch((err) => console.log(err));
    }, []);

    const handleStatus = (id, status) => {
        editBookingStatus(id, status)
            .then(() => {
                getBookings().then((res) => setBookings(res.data));
            })
            .catch((err) => console.log(err));
    };

    const handleDelete = (id) => {
        if (!window.confirm('Удалить бронь?')) return;

        deleteBooking(id)
            .then(() => {
                setBookings((prev) =>
                    prev.filter((booking) => booking._id !== id)
                );
            })
            .catch((err) => console.log(err));
    };

    return (
        <div className={styles.content}>
        <h1 className={styles.title}>
            Управление: брони
        </h1>
        
        <div className={styles.tableWrapper}>
        <table className={styles.table}>
        <thead> 
            <tr>
            <th>Пользователь</th>
                <th>Зона</th>
                <th>Дата</th>
                <th>Время</th>
                <th>Статус</th>
                <th>Действия</th>
             </tr>
        </thead>
        <tbody>
        {bookings.map((booking) => (
            <tr key={booking._id}>
                <td>{booking.userLogin}</td>
                <td>{booking.zoneName}</td>
                <td>{booking.date}</td>
                <td> {booking.startTime}–{booking.endTime}</td>
                <td> {STATUS_LABEL[booking.status]}</td>
                <td className={styles.actions}>
                     {booking.status === 'active' && (
                        <>
                        <button onClick={() => handleStatus( booking._id,  'completed' ) } >   Подтвердить   </button>
                        <button onClick={() => handleStatus(booking._id,'cancelled' )} >  Отменить  </button>
                        </>
                    )}
                    <button onClick={() => handleDelete(booking._id) } > Удалить   </button>
                </td>
                </tr>
                 ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};