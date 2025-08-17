import { FC } from 'react';
import ButtonProps from '../../types/ButtonInterface';
import { Link } from 'react-router';
import { cn } from '../../lib/utils';
import { useTranslation } from 'react-i18next';

const variantStyles = {
  primary:
    '!bg-primary !text-white !duration-300 !border-transparent hover:!bg-secondary active:!bg-secondary',
  outline:
    'bg-transparent text-primary !duration-300 border-primary hover:bg-primary hover:text-white active:bg-primary',
  secondary:
    '!bg-secondary !text-white !duration-300 !border-transparent hover:!bg-primary active:!bg-primary',
  gray: 'bg-[#939393] text-black border-transparent hover:bg-[#a1a1a1] active:bg-[#8f8f8f]',
  dark: 'bg-[#2D2D2D] text-[#808080] border-transparent hover:text-white active:bg-[#1f1f1f]',
  ghost:
    'bg-transparent text-primary border-transparent hover:bg-gray-100 active:bg-gray-200'
};

const LinkButton: FC<ButtonProps> = ({
  title = '',
  cx = '',
  icon,
  href = '',
  variant = 'primary',
  disabled = false,
  ...rest
}) => {
  const { t } = useTranslation();

  if (!href) return null;

  return (
    <Link
      to={href}
      {...rest}
      className={cn(
        '!capitalize rounded-rounded !duration-300 px-8 md:px-10 !py-2 !border !flex !items-center !gap-2',
        variantStyles[variant as keyof typeof variantStyles] ||
          variantStyles.primary,
        cx,
        disabled && 'pointer-events-none opacity-50'
      )}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {title && <span>{t(`button.${title}`)}</span>}
    </Link>
  );
};

export default LinkButton;
