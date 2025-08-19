import { Route, Routes } from 'react-router';
import { Login, NotFound, Unauthorized } from '../pages';
import MainRoutes from './MainRoutes';
import RequireBack from '../guards/ReqiureBack';

const AppRoutes = () => {
  const mainRoutes = MainRoutes();

  return (
    <>
      <Routes>
        <Route element={<RequireBack />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* super admin routes  */}
        {mainRoutes}

        {/* ** not found page */}
        <Route path="*" element={<NotFound />} />
        {/* not have permission  */}
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
