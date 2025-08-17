import { Select } from 'antd';
import { memo, ReactNode, useState } from 'react';
import {
  Control,
  FieldValues,
  FieldErrors,
  RegisterOptions,
  Controller,
  Path,
  PathValue
} from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

/**
 * ==> Props interface
 */
interface IProps<T extends FieldValues> {
  label?: string;
  name: Path<T>;
  control: Control<T>;
  rules?: RegisterOptions<T>;
  placeholder?: string;
  errors: FieldErrors<T>;
  data?: { id: number | string; name: string }[];
  loading?: boolean;
  defaultVal?: PathValue<T, Path<T>>;
  onChange?: (value: string) => void;
  hasColor?: boolean;
  mode?: 'multiple' | 'tags' | undefined;
  disabled?: boolean;
  lang?: string;
  hasLabel?: boolean;
  onClear?: () => void;
  prefix?: ReactNode;
}

/**
 * ==> Component
 */
const { Option } = Select;

const FormSelect = <T extends FieldValues>({
  control,
  rules,
  label,
  name,
  data = [],
  errors,
  loading = false,
  defaultVal,
  onChange,
  onClear,
  hasColor = false,
  mode,
  disabled = false,
  lang = '',
  hasLabel = true,
  prefix
}: IProps<T>) => {
  const errorMessage = errors[name]?.message as string;
  const [open, setOpen] = useState<boolean>(false);
  const { t } = useTranslation();
  const handleChange = (value: string) => {
    setOpen(false);
    onChange?.(value);
  };

  return (
    <fieldset
      className={cn('input-package', {
        'select-prefix': prefix
      })}
    >
      <div className="flex flex-col gap-2">
        {label && hasLabel && (
          <label htmlFor={name} className="font-semibold text-sm px-1">
            {t(`input.label.${label}`)} {lang ? t(`input.lang.${lang}`) : ''}
          </label>
        )}

        <Controller
          name={name}
          control={control}
          defaultValue={defaultVal ?? undefined}
          rules={rules}
          render={({ field }) => (
            <Select
              key={name}
              {...field}
              mode={mode}
              prefix={prefix ? <i>{prefix}</i> : null}
              allowClear
              status={errorMessage && 'error'}
              open={open}
              onClear={onClear}
              disabled={loading || disabled}
              className={cn(
                'w-full !rounded-[5px] !shadow-none !outline-none !min-h-[47.7px] md:!min-h-[47.7px]'
              )}
              onChange={(value) => {
                field.onChange(value ?? undefined);
                handleChange(value);
              }}
              // placeholder={t(`input.label.${placeholder}`)}
              placeholder={t(`input.placeholder`, {
                label: t(`input.label.${label}`)
              })}
              popupMatchSelectWidth={false}
              onDropdownVisibleChange={(open) => setOpen(open)}
            >
              {data?.map(
                (item: {
                  id: string | number;
                  code?: string;
                  name: string;
                }) => (
                  <Option key={item.id} value={item.id}>
                    {hasColor ? (
                      <div className="flex items-center gap-2">
                        <span
                          className="size-6 rounded-full "
                          style={{
                            backgroundColor: item.code
                          }}
                        ></span>
                        {item.code}
                      </div>
                    ) : (
                      item.name
                    )}
                  </Option>
                )
              )}
            </Select>
          )}
        />
      </div>

      {errorMessage && (
        <p className="text-red-500 text-xs mt-2">{errorMessage}</p>
      )}
    </fieldset>
  );
};

// Proper typing for memoized component
export default memo(FormSelect) as <T extends FieldValues>(
  props: IProps<T>
) => React.ReactElement;
