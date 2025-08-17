import * as yup from 'yup';
import i18n from 'i18next';

export const applyOfferSchema = () => {
  const commonFields = {
    delivery_days: yup.number().required(i18n.t('input.validation.required')),
    execution_plan: yup.string().required(i18n.t('input.validation.required')),
    price: yup.number().required(i18n.t('input.validation.required')),
  };

  return yup.object().shape({
    ...commonFields,
  });
};
