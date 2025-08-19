import { useLocation, useNavigate } from 'react-router';
import AuthWrapper from '../../components/common/auth/AuthWrapper';
import FormInput from '../../components/common/FormInput';
import { type FieldValues, useForm } from 'react-hook-form';
import Button from '../../components/ui/Button';
import { loginSchema } from '../../validation/auth/loginSchema';
import { yupResolver } from '@hookform/resolvers/yup';
import usePost from '../../hooks/usePost';
import { Spin } from 'antd';
import { Loading } from '../../components';
import { useDispatch } from 'react-redux';
import { setUser } from '../../store/features/UserSlice';

import useCookie from '../../hooks/useCookie';
import { useTranslation } from 'react-i18next';
import LOGO from '../../components/ui/LOGO';
import { Form } from '../../components/ui/Form';

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { setCookie } = useCookie('token', '');

  const formObject: FieldValues = {
    mode: 'all',
    resolver: yupResolver(loginSchema()),
    defaultValues: {
      platform: 'web',
      device_token: 't'
    }
  };

  const form = useForm(formObject);

  const { setError } = form || {};

  const { mutate: login, isPending } = usePost({
    endpoint: 'users/login',
    onSuccess: (data) => {
      dispatch(setUser(data?.data?.user));
      const from = location.state?.from || '/';
      navigate(from);
      const token = data?.data?.token;
      setCookie(token, {
        secure: true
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

  return (
    <>
      <Spin
        className="!h-screen !max-h-screen"
        spinning={isPending}
        indicator={<Loading cx="w-16 h-16 " />}
      >
        <div className="h-dvh grid place-items-center">
          <AuthWrapper>
            <Form form={form} onSubmit={login} cx="space-y-4 w-full">
              <div className="space-y-2 text-center">
                <LOGO />
                <p className="font-medium text-gray">{t('login.title')}</p>
              </div>

              <div className="space-y-3 w-full">
                <FormInput type="email" name="email" label="email" />
                <FormInput type="password" name="password" label="password" />

                <Button title="login" cx="mt-6 mx-auto" disabled={isPending} />
              </div>
            </Form>
          </AuthWrapper>
        </div>
      </Spin>
    </>
  );
};

export default Login;
