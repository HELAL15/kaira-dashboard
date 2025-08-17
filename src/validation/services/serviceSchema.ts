import * as yup from 'yup';
import i18n from 'i18next';

export const createServiceSchema = (update?:boolean) => {
  return yup.object().shape({
    serviceName: yup.string().required(i18n.t('input.validation.required')),
    servicePrice: yup.string().required(i18n.t('input.validation.required')),
    serviceDuration: yup.string().required(i18n.t('input.validation.required')),
    serviceCategory: yup.string().required(i18n.t('input.validation.required')),
    serviceDescription: yup.string().required(i18n.t('input.validation.required')),
    serviceImage:update?yup.mixed()  : yup.mixed().required(i18n.t('input.validation.required')),
    cover:update?yup.mixed()  :  yup.mixed().required(i18n.t('input.validation.required')),
    

  });
};