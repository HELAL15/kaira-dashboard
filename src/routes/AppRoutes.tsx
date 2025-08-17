import { Route, Routes } from 'react-router';
import {
  ForgetPassword,
  Login,
  NotFound,
  OtpRegister,
  OtpResetPassword,
  Register,
  Unauthorized,
  ResetPassword
} from '../pages';
import MainRoutes from './MainRoutes';
import RequireBack from '../guards/ReqiureBack';

const AppRoutes = () => {
  const mainRoutes = MainRoutes();

  return (
    <>
      <Routes>
        <Route element={<RequireBack />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password">
            <Route index element={<ForgetPassword />} />
            <Route path="otp" element={<OtpResetPassword />} />
          </Route>
          <Route path="/register">
            <Route index element={<Register />} />
            <Route path="otp" element={<OtpRegister />} />
          </Route>
          <Route path="/reset-password" element={<ResetPassword />} />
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
