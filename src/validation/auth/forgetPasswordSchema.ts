import * as yup from 'yup';
import i18n from 'i18next';

export const forgetPasswordSchema = () => {
  return yup.object().shape({
    email: yup.string().email(i18n.t('input.validation.email')).required(i18n.t('input.validation.required')),
  });
};