import { Navigate } from 'react-router-dom';
import { getToken } from '../auth/authUtils';

const ProtectedRoute = ({ children }) => {
  return getToken() ? children : <Navigate to="/signin" />;
};

export default ProtectedRoute;
