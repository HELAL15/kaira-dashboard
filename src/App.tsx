import { useLocation } from 'react-router';
import AppRoutes from './routes/AppRoutes';
import { useLayoutEffect } from 'react';

const App = () => {
  // Scroll to top on route change
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.key]);

  return (
    <>
      <AppRoutes />
    </>
  );
};

export default App;
