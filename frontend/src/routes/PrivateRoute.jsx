import { Navigate } from 'react-router-dom';
import { useRedux } from '../store/useRedux';

export const PrivateRoute = ({ children, isAdmin = false }) => {
  const user = useRedux();

  if (!user.id) {
    return <Navigate to="/login" replace />;
  }

  if (isAdmin && user.role !== 0) {
    return <Navigate to="/403" replace />;
  }

  return children;
};