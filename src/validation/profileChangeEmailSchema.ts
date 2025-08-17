import * as yup from 'yup';
import i18n from 'i18next';

export const profileChangeEmailSchema = () => {
  return yup.object().shape({
    email: yup
      .string()
      .required(i18n.t('input.validation.required'))
      .email(i18n.t('input.validation.email'))
      .min(11, i18n.t('input.validation.minLength',{count:11})),
  });
};