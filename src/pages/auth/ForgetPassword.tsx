import { Link, useNavigate } from 'react-router';
import AuthWrapper from '../../components/common/auth/AuthWrapper';
import Plus10 from '../../components/ui/Plus10';
import FormInput from '../../components/common/FormInput';
import { FieldValues, useForm } from 'react-hook-form';
import Button from '../../components/ui/Button';
import { Spin } from 'antd';
import { Loading } from '../../components';
import usePost from '../../hooks/usePost';
import { yupResolver } from '@hookform/resolvers/yup';
import { forgetPasswordSchema } from '../../validation/auth/forgetPasswordSchema';
import { useTranslation } from 'react-i18next';

const ForgetPassword = () => {
  const {
    control,
    formState: { errors },
    handleSubmit,
    setError,
    getValues,
  } = useForm({
    mode: 'all',
    resolver: yupResolver(forgetPasswordSchema()),
  });

  const navigate = useNavigate();
  const { t } = useTranslation();

  const { mutate: forgetPassword, isPending } = usePost({
    endpoint: 'users/password/forget',
    revalid: [],
    onSuccess: (data) => {
      navigate('otp', {
        state: {
          email: getValues('email'),
          key: data?.data?.key,
          type: 'forget',
        },
      });
    },
    onError: (error) => {
      const errs = error?.error?.response?.data?.errors;
      if (Array.isArray(errs)) {
        errs.forEach((err: { field: string; message: string }) => {
          const field = err?.field;
          setError(field as 'email', {
            type: 'server',
            message: err.message,
          });
        });
      }
    },
  });

  const onSubmit = (data: FieldValues) => {
    forgetPassword(data);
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
                  type="email"
                  name="email"
                  label="email"
                  control={control}
                  errors={errors}
                />

                <Button title="confirm" cx="mt-6 mx-auto" />
              </div>
            </form>
          </AuthWrapper>
        </div>
      </Spin>
    </>
  );
};

export default ForgetPassword;
