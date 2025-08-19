import { type FieldValues, useForm } from 'react-hook-form';
import Section from '../../components/common/Section';
import Wrapper from '../../components/common/Wrapper';
import { Form } from '../../components/ui/Form';
import { yupResolver } from '@hookform/resolvers/yup';

import FormInput from '../../components/common/FormInput';
import Button from '../../components/ui/Button';
import Heading from '../../components/common/Heading';
import { productSchema } from '../../validation/productSchema';

const CreateProduct = () => {
  const formObject: FieldValues = {
    resolver: yupResolver(productSchema)
  };

  const form = useForm(formObject);

  const onSubmit = (data: FieldValues) => {
    console.log(data);
  };

  return (
    <>
      <Heading title="createProduct" hasBack />
      <Section>
        <Wrapper>
          <Form
            form={form}
            onSubmit={onSubmit}
            cx="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <FormInput name="title" label="title" />
            <FormInput name="subTitle" label="subTitle" />
            <FormInput name="price" label="price" />
            <FormInput
              name="desc"
              label="desc"
              type="textarea"
              cx="col-span-full"
            />
            <FormInput
              name="additional_info"
              label="additionalInfo"
              type="textarea"
              cx="col-span-full"
            />

            <div className="col-span-full">
              <Button title="confirm" />
            </div>
          </Form>
        </Wrapper>
      </Section>
    </>
  );
};

export default CreateProduct;
