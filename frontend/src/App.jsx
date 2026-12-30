import { useLayoutEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components';
import {
  Main,
  Booking,
  Login,
  Register,
  Profile,
  AdminBookings,
  AdminZones,
  AdminAddZone,
  NotFound,
  Forbidden,
} from './pages';
import { PrivateRoute } from './routes/PrivateRoute';
import { store } from './store/store'

export const App = () => {
  useLayoutEffect(() => {
    const token = localStorage.getItem('token');
    const userJSON = localStorage.getItem('user');

    if (!token || !userJSON) return;

    try {
      const user = JSON.parse(userJSON);
      store.dispatch({ type: 'SET_USER', payload: { ...user, token } });
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }, []);

  return (
    <div className="app">
      <Header />
      <main className="page">
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/admin/bookings" element={<PrivateRoute isAdmin><AdminBookings /></PrivateRoute>} />
          <Route path="/admin/zones" element={<PrivateRoute isAdmin><AdminZones /></PrivateRoute>} />
          <Route path="/admin/zone/:id" element={<PrivateRoute isAdmin><AdminAddZone /></PrivateRoute>} />
          <Route path="/403" element={<Forbidden />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};