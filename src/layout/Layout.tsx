import { useEffect, useState } from 'react';
import { Outlet } from 'react-router';
import { useMediaQuery } from 'react-responsive';

import Aside from '../components/layouts/Aside';
import Menu from '../components/layouts/Menu';
import Header from '../components/layouts/Header';
import useFetch from '../hooks/useFetch';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/features/UserSlice';

const Layout = () => {
  const isMobileOrTablet = useMediaQuery({ query: '(max-width: 991px)' });

  const [collapsed, setCollapsed] = useState(isMobileOrTablet);
  const [close, setClose] = useState(isMobileOrTablet);

  const toggleCollapsed = () => setCollapsed((prev) => !prev);
  const toggleClose = () => {
    setClose((prev) => !prev);
    setCollapsed(false);
  };

  const { data: user } = useFetch({
    endpoint: '/users/profile',
    keys: ['user']
  });
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      dispatch(setUser(user?.data?.user));
    }
  }, [user, dispatch]);

  const sharedLayoutProps = {
    collapsed,
    close,
    setClose,
    toggleClose,
    setCollapsed,
    toggleCollapsed
  };

  return (
    <div className="flex overflow-x-clip dashboard-layout">
      <Aside {...sharedLayoutProps}>
        <Menu {...sharedLayoutProps} />
      </Aside>

      <div className="flex-grow w-3/4 overflow-x-clip relative ">
        <Header
          collapsed={collapsed}
          toggleCollapsed={toggleCollapsed}
          toggleClose={toggleClose}
        />

        <main role="main max-lg:w-dvw ">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
