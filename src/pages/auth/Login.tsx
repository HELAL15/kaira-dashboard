import { Link, useLocation, useNavigate } from 'react-router';
import AuthWrapper from '../../components/common/auth/AuthWrapper';
import Plus10 from '../../components/ui/Plus10';
import FormInput from '../../components/common/FormInput';
import { FieldValues, useForm } from 'react-hook-form';
import Button from '../../components/ui/Button';
import { loginSchema } from '../../validation/auth/loginSchema';
import { yupResolver } from '@hookform/resolvers/yup';
import usePost from '../../hooks/usePost';
// import getPlatform from '../../utils/getPlatform';
// import { createDeviceToken } from '../../utils/deviceToken';
import { Spin } from 'antd';
import { Loading } from '../../components';
import { useDispatch } from 'react-redux';
import { setUser } from '../../store/features/UserSlice';

import useCookie from '../../hooks/useCookie';
import { useTranslation } from 'react-i18next';
import Cookies from 'js-cookie';

const Login = () => {
  // const platform = getPlatform();
  // const device_token = createDeviceToken();

  const { t } = useTranslation();

  const deviceToken = Cookies.get('device_token');

  const formObject: FieldValues = {
    mode: 'all',
    resolver: yupResolver(loginSchema()),
    defaultValues: {
      platform: 'web',
      device_token: deviceToken || 't'
    }
  };

  const {
    control,
    formState: { errors },
    handleSubmit,
    setError
  } = useForm(formObject);

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { setCookie } = useCookie('token', '');

  const { mutate: login, isPending } = usePost({
    endpoint: 'users/login',
    onSuccess: (data) => {
      dispatch(setUser(data?.data?.user));
      const from = location.state?.from || '/dashboard';
      navigate(from);
      const token = data?.data?.token;
      setCookie(token, {
        // secure: true,
        // sameSite: 'strict'
      });
    },
    onError: (error) => {
      const errs = error?.error?.response?.data?.errors;
      if (Array.isArray(errs)) {
        errs.forEach((err: { field: string; message: string }) => {
          const field = err?.field;
          setError(field as 'email' | 'password', {
            type: 'server',
            message: err.message
          });
        });
      }
    }
  });

  const onSubmit = (data: FieldValues) => {
    login(data);
  };

  return (
    <>
      <Spin
        className="!h-screen !max-h-screen"
        spinning={isPending}
        indicator={<Loading cx="w-16 h-16 " />}
      >
        <div className="h-dvh grid place-items-center">
          <AuthWrapper>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 w-full"
            >
              <div className="space-y-2 text-center">
                <Plus10 />
                <p className="font-bold">{t('login.title')}</p>
                <p className="text-sm font-medium text-gray flex items-center justify-center gap-2">
                  <span>{t('login.dontHaveAccount')}</span>
                  <Link
                    to={'/register'}
                    className="!text-sm !text-gray !underline"
                  >
                    {t('login.signUp')}
                  </Link>
                </p>
              </div>

              <div className="space-y-3 w-full">
                <FormInput
                  type="email"
                  name="email"
                  label="email"
                  control={control}
                  errors={errors}
                />
                <div className="space-y-2">
                  <FormInput
                    type="password"
                    name="password"
                    label="password"
                    control={control}
                    errors={errors}
                  />
                  <div className="text-end">
                    <Link
                      to={'/forgot-password'}
                      className="!text-sm !text-gray !underline"
                    >
                      {t('login.forgotPassword')}
                    </Link>
                  </div>
                </div>
                <Button title="login" cx="mt-6 mx-auto" disabled={isPending} />
              </div>
            </form>
          </AuthWrapper>
        </div>
      </Spin>
    </>
  );
};

export default Login;
