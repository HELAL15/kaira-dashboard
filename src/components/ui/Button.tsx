import { FC } from 'react';
import ButtonProps from '../../types/ButtonInterface';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { FieldValues } from 'react-hook-form';

const variantStyles = {
  primary:
    'bg-primary text-white border-transparent hover:bg-secondary active:bg-secondary',
  outline:
    'bg-transparent text-primary border-primary hover:bg-primary hover:text-white active:bg-primary',
  secondary:
    'bg-secondary text-white border-transparent hover:bg-primary active:bg-primary',
  gray: 'bg-[#939393] text-black border-transparent hover:bg-[#a1a1a1] active:bg-[#8f8f8f]',
  dark: 'bg-[#2D2D2D] text-[#808080] border-transparent hover:text-white active:bg-[#1f1f1f]',
  warning:
    'bg-red-500 text-white border-transparent hover:bg-red-600 active:bg-red-700'
};

const disabledVariantStyles: FieldValues = {
  primary: 'bg-gray-400 text-white',
  outline: 'bg-gray-200 text-gray-500 border-gray-300',
  secondary: 'bg-gray-400 text-white',
  gray: 'bg-gray-300 text-gray-600',
  dark: 'bg-[#4a4a4a] text-gray-400'
};

const Button: FC<ButtonProps> = ({
  title = '',
  cx = '',
  icon,
  onClick,
  type = 'submit',
  disabled = false,
  variant = 'primary',
  ...rest
}) => {
  const { t } = useTranslation();
  const variantKey = variant as keyof typeof variantStyles;

  return (
    <button
      disabled={disabled}
      type={type}
      onClick={onClick}
      {...rest}
      className={cn(
        'capitalize rounded-rounded duration-300 px-8 md:px-10 py-2 border flex items-center gap-2',
        disabled
          ? (disabledVariantStyles[variantKey] as string)
          : variantStyles[variantKey],
        disabled ? 'cursor-not-allowed pointer-events-none' : 'cursor-pointer',
        cx
      )}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {title && <span>{t(`button.${title}`)}</span>}
    </button>
  );
};

export default Button;
