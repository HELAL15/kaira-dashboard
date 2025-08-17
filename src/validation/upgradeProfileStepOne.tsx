import * as yup from 'yup';
import i18n from 'i18next';

const phoneRegex = /^01[0-2,5]{1}[0-9]{8}$/;

export const upgradeProfileStepOneShema = () => {
  return yup.object().shape({
    name: yup
      .string()
      .min(7, i18n.t("input.validation.minLength", { count: 7 }))
      .required(i18n.t("input.validation.required")),
    position_title: yup
      .string()
      // .min(7, i18n.t("input.validation.minLength", { count: 7 }))
      .required(i18n.t("input.validation.required")),
    experience : yup
      .number()
      .typeError(i18n.t("input.validation.required"))
      .moreThan(0, i18n.t("input.validation.required"))
      .required(i18n.t("input.validation.required")),
    hour_rate :yup
      .number()
      .required(i18n.t("input.validation.required")),
    bio: yup
      .string()
      // .min(7, i18n.t("input.validation.minLength", { count: 7 }))
      .required(i18n.t("input.validation.required")),
    employment_type :yup
      .array()
      .of(yup.number().typeError(i18n.t("input.validation.invalid")))
      .min(1, i18n.t("input.validation.required"))
      .required(i18n.t("input.validation.required")), 
    category_id :yup
      .string()
      .required(i18n.t("input.validation.required")),
    specializations:  yup
        .array()
        .of(yup.number().typeError(i18n.t("input.validation.invalid")))
        .min(1, i18n.t("input.validation.required"))
        .required(i18n.t("input.validation.required")),
    skills: yup
      .array()
      .of(yup.number().typeError(i18n.t("input.validation.invalid")))
      .min(1, i18n.t("input.validation.required"))
      .required(i18n.t("input.validation.required")),
    country_id :yup
      .string()
      .required(i18n.t("input.validation.required")), 
    city_id :yup
      .string()
      .required(i18n.t("input.validation.required")), 
    phone: yup
    .string()
    .required(i18n.t("input.validation.required"))
    .matches(phoneRegex, i18n.t("input.validation.phoneFormat"))
    .min(11, i18n.t("input.validation.minLength", { count: 11 }))
    .max(11, i18n.t("input.validation.maxLength", { count: 11 })),
  });

};
