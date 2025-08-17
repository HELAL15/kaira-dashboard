// import { DatePicker, Input } from 'antd';
// import dayjs from 'dayjs';
// import {
//   Controller,
//   Control,
//   FieldValues,
//   FieldPath,
//   FieldError,
// } from 'react-hook-form';
// import { useTranslation } from 'react-i18next';
// import { cn } from '../../lib/utils';

// interface CustomInputProps<T extends FieldValues> {
//   control: Control<T>; // Use the FormData type here
//   name: FieldPath<T>;
//   rules?: object;
//   placeholder?: string;
//   type?: string;
//   errors?: FieldValues;
//   label?: string;
//   hint?: string;
//   lang?: string;
//   hasLabel?: boolean;
// }
// const { Password } = Input;
// function FormInput<T extends FieldValues>({
//   control,
//   name,
//   rules = {},
//   // placeholder = '',
//   type = 'text',
//   errors,
//   label = '',
//   lang = '',
//   hasLabel = true,
// }: CustomInputProps<T>) {
//   const { t } = useTranslation();
//   const error = errors?.[name] as FieldError | undefined;
//   const errorMessage = error?.message;
//   return (
//     <>
//       <Controller
//         name={name}
//         control={control}
//         rules={rules}
//         render={({ field }) => (
//           <>
//             <fieldset className=" w-full">
//               <div className="form-input flex flex-col gap-2">
//                 {label && hasLabel && (
//                   <label htmlFor={name} className="font-semibold text-sm px-1">
//                     {t(`input.label.${label}`)}{' '}
//                     {lang ? t(`input.lang.${lang}`) : ''}
//                   </label>
//                 )}
//                 {type === 'password' ? (
//                   <Password
//                     {...field}
//                     status={errorMessage ? 'error' : ''}
//                     id={name}
//                     placeholder={t(`input.placeholder`, {
//                       label: t(`input.label.${label}`),
//                     })}
//                     value={field.value || ''}
//                     className={cn(
//                       `  disabled:bg-[rgba(0_0_0_0.04)] disabled:text-primary disabled:cursor-not-allowed  w-full px-4 !py-3 text-base rounded-rounded border   duration-300 disabled:hover:border-slate-200 hover:!border-primary disabled:focus:border-slate-200 focus:!border-primary ${
//                         errorMessage ? 'border-red-500' : ''
//                       }`
//                     )}
//                   />
//                 ) : type === 'date' ? (
//                   <DatePicker
//                     {...field}
//                     id={name}
//                     status={errorMessage ? 'error' : ''}
//                     defaultValue={dayjs()}
//                     format="YYYY-MM-DD"
//                     className={cn(
//                       `  disabled:bg-[rgba(0_0_0_0.04)] disabled:text-primary disabled:cursor-not-allowed  w-full px-4 !py-3 text-base rounded-rounded border   duration-300 disabled:hover:border-slate-200 hover:!border-primary disabled:focus:border-slate-200 focus:!border-primary ${
//                         errorMessage
//                           ? '!border-red-500 focus:!border-red-500'
//                           : ''
//                       }  `
//                     )}
//                   />
//                 ) : type === 'textarea' ? (
//                   <Input.TextArea
//                     {...field}
//                     id={name}
//                     rows={6}
//                     status={errorMessage ? 'error' : ''}
//                     placeholder={t(`input.placeholder`, {
//                       label: t(`input.label.${label}`),
//                     })}
//                     className={cn(
//                       `  disabled:bg-[rgba(0_0_0_0.04)] disabled:text-primary disabled:cursor-not-allowed  w-full px-4 !py-3 text-base rounded-rounded border   duration-300 disabled:hover:border-slate-200 hover:!border-primary disabled:focus:border-slate-200 focus:!border-primary ${
//                         errorMessage ? 'border-red-500' : ''
//                       }`
//                     )}
//                   />
//                 ) : (
//                   <Input
//                     {...field}
//                     id={name}
//                     type={type}
//                     status={errorMessage ? 'error' : ''}
//                     variant="outlined"
//                     placeholder={t(`input.placeholder`, {
//                       label: t(`input.label.${label}`),
//                     })}
//                     value={field.value || ''}
//                     className={cn(
//                       `  disabled:bg-[rgba(0_0_0_0.04)] disabled:text-primary disabled:cursor-not-allowed  w-full px-4 !py-3 text-base rounded-rounded border   duration-300 disabled:hover:border-slate-200 hover:!border-primary disabled:focus:border-slate-200 focus:!border-primary ${
//                         errorMessage
//                           ? '!border-red-500 focus:!border-red-500'
//                           : ''
//                       }  `
//                     )}
//                   />
//                 )}
//               </div>
//               {error && (
//                 <span className="text-red-500 text-xs">{errorMessage}</span>
//               )}
//             </fieldset>
//             {/* {(hint || error) && (
//               <div className="flex flex-col gap-2">
//                 {hint && (
//                   <Tooltip title={hint}>
//                     <span className="text-gray-400/70 w-fit px-1 flex items-center gap-1 text-xs cursor-pointer">
//                       <FaRegQuestionCircle className="text-sm" />
//                       {t(`hint`)}
//                     </span>
//                   </Tooltip>
//                 )}

//               </div>
//             )} */}
//           </>
//         )}
//       />
//     </>
//   );
// }

// export default FormInput;
import { DatePicker, Input, Checkbox, Radio } from 'antd';

import dayjs from 'dayjs';
import {
  Controller,
  Control,
  FieldValues,
  FieldPath,
  FieldError
} from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

interface CustomInputProps<T extends FieldValues> {
  control: Control<T>;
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
}
const { Password } = Input;

function FormInput<T extends FieldValues>({
  control,
  name,
  rules = {},
  type = 'text',
  errors,
  label = '',
  lang = '',
  hasLabel = true,
  options = [],
  rowsTextarea = 6
}: CustomInputProps<T>) {
  const { t } = useTranslation();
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
          <fieldset className="w-full">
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
                    ${errorMessage ? 'border-red-500' : ''}`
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
                    ${errorMessage ? 'border-red-500' : ''}`
                  )}
                />
              ) : type === 'checkbox' ? (
                <div className="flex flex-col gap-2">
                  {options.map((opt) => (
                    // text-[#d9d9d9]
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
                  placeholder={t(`input.placeholder`, {
                    label: t(`input.label.${label}`)
                  })}
                  value={field.value || ''}
                  className={cn(
                    `w-full px-4 !py-3 text-base rounded-rounded border 
                    ${errorMessage ? '!border-red-500' : ''}`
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
