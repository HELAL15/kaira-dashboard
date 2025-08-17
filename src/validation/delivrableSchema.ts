import * as yup from 'yup';
import i18n from 'i18next';

export const delivrableSchema = () => {
  return yup.object().shape({
    title: yup.string().required(i18n.t('input.validation.required')),
    description: yup.string().required(i18n.t('input.validation.required')),
    files:  yup.mixed().required(i18n.t('input.validation.required')),
    

  });
};