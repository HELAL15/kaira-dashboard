import { FC, memo, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface IProps {
  collapsed?: boolean;
  toggleCollapsed?: () => void;
  setCollapsed: (collapsed: boolean) => void;
  close?: boolean;
  toggleClose?: () => void;
  setClose: (close: boolean) => void;
  children?: ReactNode;
}

const Aside: FC<IProps> = ({ collapsed, children }) => {
  return (
    <aside
      className={cn(
        ' flex-col hidden lg:flex !bg-white pb-5 fixed lg:sticky top-0 lg:inset-x-0  h-dvh z-[999] bg-body-secondary duration-300 w-[95%] md:w-[40%] flex-shrink-0',
        collapsed ? 'lg:w-[90px]' : ' lg:w-[22%] xl:w-[19%]'
      )}
    >
      {children}
    </aside>
  );
};

export default memo(Aside);
