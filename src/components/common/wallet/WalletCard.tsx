import { FieldValues } from 'react-hook-form';
import { cn } from '../../../lib/utils';

interface IProps {
  item: FieldValues;
  walletId?: string | number;
  onClick?: () => void;
}

const WalletCard = ({ onClick, item, walletId }: IProps) => {
  const { id, name: title, value: price, icon } = item;
  const active = walletId === id;

  return (
    <>
      <div
        onClick={onClick}
        className={
          'card cursor-pointer relative flex flex-col justify-center group'
        }
      >
        <div
          className={cn(
            'flex items-center justify-between gap-4 duration-300 shadow-shadow group-active:bg-secondary group-hover:bg-secondary group-active:text-white group-hover:text-white  bg-white py-8 px-6 rounded-3xl',
            active && 'bg-secondary text-white'
          )}
        >
          <i className="relative size-14 grid place-items-center rounded-full">
            <span
              className={cn(
                'absolute inset-0 duration-300 group-active:bg-primary group-hover:bg-primary bg-secondary rounded-full opacity-20 group-hover:opacity-100',
                active && 'bg-primary opacity-100'
              )}
            />
            <span className="relative text-2xl duration-300 group-active:text-white group-hover:text-white text-primary">
              <img src={icon} alt={title} className="w-8 h-8 object-contain" />
            </span>
          </i>
          <div className="flex flex-col gap-1">
            <p className="text-xl font-bold ">{price}</p>
            <p
              className={cn(
                'text-base font-semibold duration-300 group-active:opacity-100 group-hover:opacity-100 opacity-80',
                active && 'opacity-100'
              )}
            >
              {title}
            </p>
          </div>
        </div>
        <span
          className={cn(
            'mx-auto w-[85%] h-3 bg-secondary group-active:bg-primary group-hover:bg-primary  opacity-20 rounded-b-full',
            active && 'bg-primary'
          )}
        />
      </div>
    </>
  );
};

export default WalletCard;
