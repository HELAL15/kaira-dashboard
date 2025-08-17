import { Modal, Spin } from 'antd';
import { useState } from 'react';
import FormInput from '../../components/common/FormInput';
import Button from '../../components/ui/Button';
import { Link, useNavigate } from 'react-router';
import Plus10 from '../../components/ui/Plus10';
import { FieldValues, useForm } from 'react-hook-form';
import { registerSchema } from '../../validation/auth/registerSchema';
import usePost from '../../hooks/usePost';
import { yupResolver } from '@hookform/resolvers/yup';
import useFetch from '../../hooks/useFetch';
import { Trans, useTranslation } from 'react-i18next';
import { Loading } from '../../components';
import AuthWrapper from '../../components/common/auth/AuthWrapper';
// ...

const Register = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [modalType, setModalType] = useState<'terms' | 'privacy' | null>(null);

  const { data: terms, isLoading: isTermsLoading } = useFetch({
    endpoint: 'terms',
    keys: ['terms'],
  });
  const termsData = terms?.data?.terms || [];

  const { data: privacy, isLoading: isPrivacyLoading } = useFetch({
    endpoint: 'privacy',
    keys: ['privacy'],
  });
  const privacyData = privacy?.data?.privacy || [];

  const {
    control,
    formState: { errors },
    handleSubmit,
    setError,
    getValues,
  } = useForm({
    mode: 'all',
    resolver: yupResolver(registerSchema()),
  });

  const { mutate: register, isPending } = usePost({
    endpoint: 'users/register',
    revalid: [],
    onSuccess: (data) => {
      navigate('otp', {
        state: {
          email: getValues('email'),
          key: data?.data?.key,
          type: 'register',
        },
      });
    },
    onError: (error) => {
      const errs = error?.error?.response?.data?.errors;
      if (Array.isArray(errs)) {
        errs.forEach((err: { field: string; message: string }) => {
          const field = err?.field;
          setError(field as 'email' | 'password', {
            type: 'server',
            message: err.message,
          });
        });
      }
    },
  });

  const onSubmit = (data: FieldValues) => {
    register(data);
  };

  const isModalOpen = modalType !== null;
  const isLoading = modalType === 'terms' ? isTermsLoading : isPrivacyLoading;
  const modalTitle =
    modalType === 'terms'
      ? t('register.terms')
      : modalType === 'privacy'
      ? t('register.privacyPolicy')
      : '';

  const modalContent =
    modalType === 'terms'
      ? termsData
      : modalType === 'privacy'
      ? privacyData
      : [];

  return (
    <Spin
      spinning={isPending}
      className="!h-screen !max-h-screen"
      indicator={<Loading cx="w-16 h-16" />}
    >
      <div className="h-dvh grid place-items-center">
        <AuthWrapper>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
            <div className="space-y-2 text-center">
              <Plus10 />
              <p className="font-bold">{t('register.title')}</p>
              <p className="text-sm font-medium text-gray flex items-center justify-center gap-2">
                <span>{t('register.haveAccount')}</span>
                <Link to={'/login'} className="!text-sm !text-gray !underline">
                  {t('register.signIn')}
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
              <FormInput
                type="password"
                name="password"
                label="password"
                control={control}
                errors={errors}
              />
              <Button title="register" cx="mt-6 mx-auto" />

              <p className="text-sm text-gray font-custom mt-6">
                <Trans
                  i18nKey="register.userAgreement"
                  components={{
                    terms: (
                      <span
                        className="!text-primary underline cursor-pointer"
                        onClick={() => setModalType('terms')}
                      />
                    ),
                    privacyPolicy: (
                      <span
                        className="!text-primary underline cursor-pointer"
                        onClick={() => setModalType('privacy')}
                      />
                    ),
                  }}
                />
              </p>
            </div>
          </form>
        </AuthWrapper>
      </div>

      <Modal
        open={isModalOpen}
        onCancel={() => setModalType(null)}
        title={modalTitle}
        centered
        footer={null}
        width={{
          xs: '90%',
          sm: '80%',
          md: '70%',
          lg: '75%',
          xl: '65%',
          xxl: '55%',
        }}
        className="dashboard-modal"
      >
        <Spin spinning={isLoading}>
          <div className="text-sm text-gray max-h-[550px] overflow-y-auto space-y-5">
            {modalContent.map((item: FieldValues) => (
              <div key={item.id} className="space-y-1">
                <p className="font-bold">{item.title}</p>
                <p>{item.content}</p>
              </div>
            ))}
          </div>
        </Spin>
      </Modal>
    </Spin>
  );
};

export default Register;
