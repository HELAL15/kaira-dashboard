import { Navigate, Outlet } from 'react-router';
import useAuth from '../hooks/useAuth';

const ReqiureBack = () => {
  const { isLoggedIn } = useAuth();

  return !isLoggedIn ? <Outlet /> : <Navigate to="/" replace />;
};

export default ReqiureBack;
