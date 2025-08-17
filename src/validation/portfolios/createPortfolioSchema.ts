import * as yup from 'yup';
import i18n from 'i18next';

export const createPortfolioSchema = () => {
  return yup.object().shape({
    role: yup.string().required(i18n.t('input.validation.required')),
    name: yup.string().required(i18n.t('input.validation.required')),
    project_name: yup.string().required(i18n.t('input.validation.required')),
    date_from: yup.string().required(i18n.t('input.validation.required')),
    date_to: yup.string().required(i18n.t('input.validation.required')),
    employment_type_id:yup.string().required(i18n.t('input.validation.required')),
    description : yup.string().required(i18n.t('input.validation.required')),
    url: yup
        .string()
        .required(i18n.t('input.validation.required'))
        .url(i18n.t('input.validation.invalidUrl')),
  });
};