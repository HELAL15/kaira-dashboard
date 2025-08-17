import * as yup from 'yup';
import i18n from '../../i18n/i18n';

export const enterpriseSchema = () => {
  return yup.object().shape({
    email: yup
      .string()
      .required(i18n.t('input.validation.required'))
      .email(i18n.t('input.validation.email'))
      .min(11, i18n.t('input.validation.minLength',{count:11})),
    name : yup.string().required(i18n.t('input.validation.required')),
    // subject:  yup.string().required(i18n.t('input.validation.required')),
    message: yup.string().required(i18n.t('input.validation.required')),
    category_id : yup.number().required(i18n.t('input.validation.required')),
    specialization_id: yup.number().required(i18n.t('input.validation.required'))
  });
};