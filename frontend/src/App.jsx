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
  AdminZoneCreate,
  AdminZoneEdit,
  NotFound,
  Forbidden,
} from './pages';
import { PrivateRoute } from './routes/PrivateRoute';

export const App = () => {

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
          <Route path="/admin/zone/create" element={<PrivateRoute isAdmin><AdminZoneCreate /></PrivateRoute>} />
          <Route path="/admin/zone/edit/:id" element={<PrivateRoute isAdmin><AdminZoneEdit /></PrivateRoute>} />
          <Route path="/403" element={<Forbidden />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};