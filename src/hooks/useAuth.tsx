import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import useCookie from './useCookie';

const useAuth = () => {
  const data = useSelector((state: RootState) => state.user);

  const { isAuthenticated, data: user } = data || {};

  const { type } = user || [];

  const { cookieValue: token } = useCookie('token', '');

  const isLoggedIn = isAuthenticated && token;

  return { isAuthenticated, user, type, token, isLoggedIn };
};

export default useAuth;
