import useCookie from '../hooks/useCookie';
import usePost from '../hooks/usePost';
import { removeUser } from '../store/features/UserSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { persistor } from '../store/store';
import { useQueryClient } from '@tanstack/react-query';

const useLogoutService = () => {
  const { removeCookie } = useCookie('token', '');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: logout, isPending } = usePost({
    endpoint: 'users/logout',
    revalid: [],
    onSuccess: () => {
      removeCookie();
      dispatch(removeUser());
      queryClient.clear();
      navigate('/');
      persistor.purge();
    }
  });

  const handleLogout = () => {
    dispatch(removeUser());
    navigate('/');
    logout({});
  };

  return { handleLogout, isPending };
};

export default useLogoutService;
