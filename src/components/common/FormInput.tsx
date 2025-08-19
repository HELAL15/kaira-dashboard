import { DatePicker, Input, Checkbox, Radio } from 'antd';

import dayjs from 'dayjs';
import {
  Controller,
  Control,
  type FieldValues,
  FieldPath,
  FieldError,
  useFormContext
} from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

interface CustomInputProps<T extends FieldValues> {
  control?: Control<T>;
  name: FieldPath<T>;
  rules?: object;
  placeholder?: string;
  type?: string;
  errors?: FieldValues;
  label?: string;
  hint?: string;
  lang?: string;
  hasLabel?: boolean;
  options?: { label: string; value: string }[];
  rowsTextarea?: number;
  cx?: string;
}
const { Password } = Input;

function FormInput<T extends FieldValues>({
  name,
  rules = {},
  type = 'text',
  label = '',
  lang = '',
  hasLabel = true,
  options = [],
  rowsTextarea = 6,
  cx
}: CustomInputProps<T>) {
  const { t } = useTranslation();

  const {
    control,
    formState: { errors }
  } = useFormContext();

  const error = errors?.[name] as FieldError | undefined;
  const errorMessage = error?.message;
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => {
        const { onChange, value } = field;

        return (
          <fieldset className={cn('w-full', cx)}>
            <div className="form-input flex flex-col gap-2">
              {label && hasLabel && (
                <label htmlFor={name} className="font-semibold text-sm px-1">
                  {t(`input.label.${label}`)}{' '}
                  {lang ? t(`input.lang.${lang}`) : ''}
                </label>
              )}

              {type === 'password' ? (
                <Password
                  {...field}
                  id={name}
                  placeholder={t(`input.placeholder`, {
                    label: t(`input.label.${label}`)
                  })}
                  status={errorMessage ? 'error' : ''}
                  value={field.value || ''}
                  className={cn(
                    `w-full px-4 !py-3 text-base rounded-rounded border 
                    `
                  )}
                />
              ) : type === 'date' ? (
                <DatePicker
                  {...field}
                  id={name}
                  status={errorMessage ? 'error' : ''}
                  defaultValue={dayjs()}
                  format="YYYY-MM-DD"
                  className={cn(
                    `w-full px-4 !py-3 text-base rounded-rounded border 
                    ${errorMessage ? '!border-red-500' : ''}`
                  )}
                />
              ) : type === 'textarea' ? (
                <Input.TextArea
                  {...field}
                  id={name}
                  rows={rowsTextarea}
                  status={errorMessage ? 'error' : ''}
                  placeholder={t(`input.placeholder`, {
                    label: t(`input.label.${label}`)
                  })}
                  className={cn(
                    `w-full px-4 !py-3 text-base rounded-rounded border 
                    `
                  )}
                />
              ) : type === 'checkbox' ? (
                <div className="flex flex-col gap-2">
                  {options.map((opt) => (
                    <Checkbox
                      className={cn(
                        `w-full  text-base rounded-rounded !text-[rgba(0,0,0,0.25)]
                         ${errorMessage ? '!border-red-500' : ''}`
                      )}
                      key={opt.value}
                      checked={
                        Array.isArray(value) ? value.includes(opt.value) : false
                      }
                      onChange={(e) => {
                        if (e.target.checked) {
                          onChange([...(value || []), opt.value]);
                        } else {
                          onChange(
                            value.filter((v: string) => v !== opt.value)
                          );
                        }
                      }}
                    >
                      {opt.label}
                    </Checkbox>
                  ))}
                </div>
              ) : type === 'radio' ? (
                <Radio.Group onChange={(e) => onChange(e.target.value)}>
                  {options.map((opt) => (
                    <Radio
                      key={opt.value}
                      value={opt.value}
                      className={cn(
                        `w-full  text-base rounded-rounded !text-[rgba(0,0,0,0.25)]
                         ${errorMessage ? '!border-red-500' : ''}`
                      )}
                    >
                      {opt.label}
                    </Radio>
                  ))}
                </Radio.Group>
              ) : (
                <Input
                  {...field}
                  id={name}
                  type={type}
                  status={errorMessage ? 'error' : ''}
                  placeholder={t(`input.placeholder`, {
                    label: t(`input.label.${label}`)
                  })}
                  value={field.value || ''}
                  className={cn(
                    `w-full px-4 !py-3 text-base rounded-rounded border 
                   `
                  )}
                />
              )}
            </div>

            {error && (
              <span className="text-red-500 text-xs">{errorMessage}</span>
            )}
          </fieldset>
        );
      }}
    />
  );
}

export default FormInput;
