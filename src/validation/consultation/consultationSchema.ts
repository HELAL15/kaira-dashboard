import * as yup from 'yup';
import i18n from 'i18next';

export const consultationSchema = (update?: boolean):yup.AnyObjectSchema => {
  const commonFields = {
    category_id: yup.string().required(i18n.t('input.validation.required')),
    price_range_id: yup.string().required(i18n.t('input.validation.required')),
    date_range_id: yup.string().required(i18n.t('input.validation.required')),
    description: yup.string().required(i18n.t('input.validation.required')),
    link: yup.string().required(i18n.t('input.validation.required')),
    specialization_id: yup.string().required(i18n.t('input.validation.required')),
    title: yup.string().required(i18n.t('input.validation.required')),
  };

  if (update) {
    return yup.object().shape({
      ...commonFields,
      image: yup.mixed().default([]),
      removedImages: yup.array().of(yup.string()).default([]),
    });
  }

  return yup.object().shape({
    ...commonFields,
    image: yup.mixed().required(i18n.t('input.validation.required')),
  });
};
