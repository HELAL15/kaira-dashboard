import * as yup from 'yup';
import i18n from 'i18next';
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
export const loginSchema = () => {
  return yup.object().shape({
    email: yup.string().email(i18n.t('input.validation.email')).required(i18n.t('input.validation.required')),
    password: yup.string().required(i18n.t('input.validation.required')).min(8, i18n.t('input.validation.password.min'))
    .matches(
      passwordRegex,
      i18n.t('input.validation.password.pattern')
    ).required(i18n.t('input.validation.required')),
    
    device_token: yup.string(),
    platform: yup.string().required(i18n.t('input.validation.required')),
  });
};


