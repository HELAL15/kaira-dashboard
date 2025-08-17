import * as yup from 'yup';
import i18n from 'i18next';

export const profileCompleteShema = () => {
  return yup.object().shape({
    name: yup
      .string()
      .min(7, i18n.t("input.validation.minLength", { count: 7 }))
      .required(i18n.t("input.validation.required")),
  });

};
