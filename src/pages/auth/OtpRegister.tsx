import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import AuthWrapper from '../../components/common/auth/AuthWrapper';
import Plus10 from '../../components/ui/Plus10';
import { FieldValues, useForm, Controller } from 'react-hook-form';
import Button from '../../components/ui/Button';
import OTP from 'antd/es/input/OTP';
import usePost from '../../hooks/usePost';
import { Spin } from 'antd';
import { Loading } from '../../components';
import useCookie from '../../hooks/useCookie';
import { useDispatch } from 'react-redux';
import { setUser } from '../../store/features/UserSlice';
import { useTranslation } from 'react-i18next';

const OtpRegister = () => {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors },
    handleSubmit,
    setError
  } = useForm({
    mode: 'all'
  });

  const navigate = useNavigate();
  const { setCookie } = useCookie('token', '');
  const dispatch = useDispatch();

  const { state } = useLocation();
  const { email, key, type } = state || {};
  const { mutate: verifyOtp, isPending } = usePost({
    endpoint: 'users/checkOtp',
    revalid: [],
    onSuccess: (data) => {
      setCookie(data?.data?.token);
      dispatch(setUser(data?.data?.user));
      navigate('/dashboard');
    },
    onError: (error) => {
      const errs = error?.error?.response?.data?.errors;
      if (Array.isArray(errs)) {
        errs.forEach((err: { field: string; message: string }) => {
          const field = err?.field;
          setError(field as 'email', {
            type: 'server',
            message: err.message
          });
        });
      }
    }
  });

  const onSubmit = (data: FieldValues) => {
    verifyOtp({ email, key, otp: data.otp, type });
  };

  const { mutate: resendOtp, isPending: isResending } = usePost({
    endpoint: 'users/resend-otp'
  });

  const onResend = () => {
    resendOtp({ email, key, type });
  };

  if (!email || !key || !type) {
    return <Navigate to="/register" />;
  }

  return (
    <>
      <Spin
        spinning={isPending || isResending}
        indicator={<Loading cx="w-16 h-16" />}
        className="!h-screen !max-h-screen"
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
                  {t('otp.titleVerify')}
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
                <p className="text-sm text-gray w-full md:max-w-[300px] mx-auto">
                  {t('otp.desc')}
                </p>
              </div>
              <div className="space-y-3 w-full flex items-center justify-center flex-col">
                <Controller
                  name="otp"
                  control={control}
                  rules={{ required: 'OTP is required' }}
                  render={({ field }) => (
                    <div className="space-y-4">
                      <OTP
                        {...field}
                        length={4}
                        className="mx-auto"
                        status={errors.otp ? 'error' : ''}
                      />
                      {errors.otp && (
                        <span className="text-red-500 text-xs block">
                          {errors.otp.message as string}
                        </span>
                      )}
                      <p className="text-sm text-gray w-full md:max-w-[300px] mx-auto flex items-center justify-center gap-2">
                        {t('otp.didntReceive')}
                        <span
                          onClick={onResend}
                          className="text-primary cursor-pointer underline"
                        >
                          {t('otp.resend')}
                        </span>
                      </p>
                    </div>
                  )}
                />

                <Button title="verify" cx="mt-6 mx-auto" />
              </div>
            </form>
          </AuthWrapper>
        </div>
      </Spin>
    </>
  );
};

export default OtpRegister;
