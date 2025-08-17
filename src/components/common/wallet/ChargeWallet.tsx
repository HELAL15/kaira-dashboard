import { useRef, useEffect, useState } from 'react';
import { Controller, FieldValues, useForm } from 'react-hook-form';
import useToggle from '../../../hooks/useToggle';
import Button from '../../ui/Button';
import FormInput from '../FormInput';
import ModalMain from '../ModalMain';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTranslation } from 'react-i18next';
import { Radio, Spin } from 'antd';
import visa from '/assets/images/visa.png';
import mastercard from '/assets/images/mastercard.png';
import mada from '/assets/images/mada.png';
import usePost from '../../../hooks/usePost';
import { useSearchParams } from 'react-router';
import useFetch from '../../../hooks/useFetch';
import { useQueryClient } from '@tanstack/react-query';

declare global {
  interface Window {
    wpwlOptions?: FieldValues;
  }
}

const ChargeWallet = () => {
  const { t } = useTranslation();

  const invoice_id = '8fdb0a75-34b4-4b9e-9af5-341354d1b547';

  const schema = yup.object().shape({
    amount: yup
      .string()
      .min(1, t('input.validations.minOne'))
      .required(t('input.validation.required'))
  });

  const schemaMethod = yup.object().shape({
    method: yup.string().required(t('input.validation.required'))
  });

  const [isToggle, toggle] = useToggle(false);
  const [isSuccess, setIsSuccess] = useToggle(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    mode: 'all',
    resolver: yupResolver(schema),
    defaultValues: {
      amount: ''
    }
  });
  const amount = watch('amount');

  const {
    control: controlMethod,
    handleSubmit: handleSubmitMethod,
    formState: { errors: errorsMethod },
    watch: watchMethod
  } = useForm({
    mode: 'all',
    resolver: yupResolver(schemaMethod),
    defaultValues: {
      method: ''
    }
  });
  const method = watchMethod('method');

  const formRef = useRef<HTMLDivElement>(null);
  const [checkoutId, setCheckoutId] = useState('');

  const extractCheckoutId = (formString: string): string => {
    const match = formString.match(/checkoutId=([^"]+)/);
    return match?.[1] ?? '';
  };

  const { mutate: getPaymentForm, isPending } = usePost({
    endpoint: 'get-payment-form',
    onSuccess: (data) => {
      const formHtml = data?.data?.form || '';
      const id = extractCheckoutId(formHtml);
      setCheckoutId(id);
    },
    alertToast: false
  });

  const onSubmit = () => {
    if (Number(amount) > 0) {
      toggle();
      setIsSuccess();
      setCheckoutId('');
    }
  };

  const onSubmitMethod = () => {
    if (method) {
      getPaymentForm({
        payment_method: method,
        type: 'wallet',
        invoice_id: '8fdb0a75-34b4-4b9e-9af5-341354d1b547',
        amount: amount,
        url: `${window.location.origin}/dashboard/wallet?paymentMethod=${method}&paymentType=wallet&amount=${amount}`
      });
    }
  };

  useEffect(() => {
    if (!checkoutId || !formRef.current) return;

    formRef.current.innerHTML = '';

    window.wpwlOptions = { style: 'card' };

    const form = document.createElement('form');
    form.className = 'paymentWidgets';
    form.setAttribute('data-brands', method || 'VISA');
    formRef.current.appendChild(form);

    const script = document.createElement('script');
    script.src = `https://eu-test.oppwa.com/v1/paymentWidgets.js?checkoutId=${checkoutId}`;
    script.async = true;
    formRef.current.appendChild(script);

    return () => {
      window.wpwlOptions = undefined;
    };
  }, [checkoutId, method]);

  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const paymentMethod = searchParams.get('paymentMethod');
  const paymentTypeSearch = searchParams.get('paymentType');
  const amountSearch = searchParams.get('amount');

  const endpoint = `get-payment-status?id=${id}&invoice_id=${invoice_id}&payment_method=${paymentMethod}&type=${paymentTypeSearch}&amount=${amountSearch}`;

  const { data } = useFetch({
    endpoint: endpoint,
    enabled: !!id
  });

  const queryClient = useQueryClient();

  useEffect(() => {
    queryClient.invalidateQueries({
      queryKey: ['payments', 1]
    });
    queryClient.invalidateQueries({
      queryKey: ['wallet']
    });
  }, [queryClient, id, data]);

  return (
    <>
      <Button title="charge" onClick={toggle} />

      <ModalMain
        confirmLoading={false}
        isToggle={isToggle}
        toggle={toggle}
        title="charge"
      >
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <FormInput
            name="amount"
            control={control}
            errors={errors}
            label="amount"
            type="number"
            placeholder="Enter amount"
          />
          {amount && (
            <div className="text-sm">
              <p className="flex items-center flex-wrap gap-2 text-gray">
                Final amount after adding
                <span className="text-white rounded-rounded bg-primary px-2 py-1">
                  2.5%
                </span>
                processing fee to the payment process
              </p>
              <p className="text-primary text-xl text-center py-4">
                * {(Number(amount) + Number(amount) * (2.5 / 100)).toFixed(2)} *
              </p>
              <p className="text-gray text-xs">
                Payment processing fees are deducted by electronic payment
                gateways such as mada and credit cards.
              </p>
            </div>
          )}
          <div className="flex items-center justify-end w-full">
            <Button title="confirm" />
          </div>
        </form>
      </ModalMain>

      <ModalMain isToggle={isSuccess} toggle={setIsSuccess} title="charge">
        <Spin spinning={isPending} size="large">
          {!checkoutId ? (
            <form
              onSubmit={handleSubmitMethod(onSubmitMethod)}
              className="flex flex-col gap-4"
            >
              <Controller
                control={controlMethod}
                name="method"
                render={({ field }) => (
                  <Radio.Group
                    className="payment-methods"
                    block
                    {...field}
                    options={[
                      {
                        value: 'VISA',
                        label: (
                          <img
                            src={visa}
                            alt="visa"
                            className="w-10 h-10 object-contain"
                          />
                        )
                      },
                      {
                        value: 'MASTERCARD',
                        label: (
                          <img
                            src={mastercard}
                            alt="mastercard"
                            className="w-10 h-10 object-contain"
                          />
                        )
                      },
                      {
                        value: 'MADA',
                        label: (
                          <img
                            src={mada}
                            alt="mada"
                            className="w-10 h-10 object-contain"
                          />
                        )
                      }
                    ]}
                    optionType="button"
                  />
                )}
              />
              {errorsMethod.method && (
                <p className="text-red-500 text-sm col-span-full">
                  {errorsMethod.method.message}
                </p>
              )}
              <div className="col-span-full flex justify-end">
                <Button title="confirm" />
              </div>
            </form>
          ) : (
            <div ref={formRef} />
          )}
        </Spin>
      </ModalMain>
    </>
  );
};

export default ChargeWallet;
