import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import AuthWrapper from '../../components/common/auth/AuthWrapper';
import Plus10 from '../../components/ui/Plus10';
import FormInput from '../../components/common/FormInput';
import { FieldValues, useForm } from 'react-hook-form';
import Button from '../../components/ui/Button';

import { yupResolver } from '@hookform/resolvers/yup';
import usePost from '../../hooks/usePost';

import { Spin } from 'antd';

import { resetPasswordSchema } from '../../validation/auth/resetPasswordSchema';
import { Loading } from '../../components';
import { useTranslation } from 'react-i18next';

const ResetPassword = () => {
  const { state } = useLocation();
  const { t } = useTranslation();
  const { email, key, type } = state || {};
  const {
    control,
    formState: { errors },
    handleSubmit,
    setError,
  } = useForm({
    mode: 'all',
    resolver: yupResolver(resetPasswordSchema()),
  });

  const navigate = useNavigate();

  const { mutate: resetPassword, isPending } = usePost({
    endpoint: '/users/password/reset',
    revalid: [],
    onSuccess: (data) => {
      navigate('/login');
      console.log(data);
    },
    onError: (error) => {
      const errs = error?.error?.response?.data?.errors;
      if (Array.isArray(errs)) {
        errs.forEach((err: { field: string; message: string }) => {
          const field = err?.field;
          setError(field as 'password_confirmation' | 'password', {
            type: 'server',
            message: err.message,
          });
        });
      }
    },
  });

  const onSubmit = (data: FieldValues) => {
    resetPassword({
      key,
      password: data.password,
      password_confirmation: data.password_confirmation,
    });
  };

  if (!email || !key || !type) {
    return <Navigate to="/login" />;
  }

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
              <div className="space-y-2 text-center mb-6">
                <Plus10 />
                <p className="font-bold">
                  {t('otp.titleReset')}
                  <span className="text-sm font-medium text-gray flex items-center justify-center gap-2">
                    {t('or')}
                    <Link
                      to={'/login'}
                      className="!text-sm !text-gray !underline"
                    >
                      {t('otp.login')}
                    </Link>
                  </span>
                </p>
              </div>

              <div className="space-y-3 w-full">
                <FormInput
                  type="password"
                  name="password"
                  label="password"
                  control={control}
                  errors={errors}
                />

                <FormInput
                  type="password"
                  name="password_confirmation"
                  label="confirmPassword"
                  control={control}
                  errors={errors}
                />

                <Button
                  title="confirm"
                  cx="mt-6 mx-auto"
                  disabled={isPending}
                />
              </div>
            </form>
          </AuthWrapper>
        </div>
      </Spin>
    </>
  );
};

export default ResetPassword;
