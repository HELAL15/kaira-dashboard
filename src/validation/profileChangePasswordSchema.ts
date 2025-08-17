
import * as yup from 'yup';
import i18n from 'i18next';
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
export const profileChangePasswordSchema = () => {
  return yup.object().shape({
    password: yup.string().min(8, i18n.t('input.validation.password.min'))
    .matches(
      passwordRegex,
      i18n.t('input.validation.password.pattern')
    ).required(i18n.t('input.validation.required')),
    confirmpassword: yup
      .string().min(8, i18n.t('input.validation.password.min')).matches(
        passwordRegex,
        i18n.t('input.validation.password.pattern')
      )
      .required(i18n.t('input.validation.required'))
      .oneOf([yup.ref('password')], i18n.t('input.validation.passwordsMustMatch')),
  });
};
