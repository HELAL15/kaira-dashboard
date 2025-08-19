import { FormProvider, UseFormReturn, type FieldValues } from 'react-hook-form';
import { cn } from '../../lib/utils';

interface FormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: (data: T) => void;
  children: React.ReactNode;
  cx?: string;
}

export const Form = <T extends FieldValues>({
  form,
  onSubmit,
  children,
  cx
}: FormProps<T>) => {
  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn('space-y-4', cx)}
      >
        {children}
      </form>
    </FormProvider>
  );
};
