import * as yup from 'yup';

export const productSchema = yup.object({
  title: yup.string().required(),
  price: yup.string().required(),
  desc: yup.string().required(),
  subTitle: yup.string().required(),
  additional_info: yup.string().required()
});