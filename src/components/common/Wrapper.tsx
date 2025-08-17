import { FC, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface IProps {
  children: ReactNode;
  cx?: string;
  inModal?: boolean;
}

const Wrapper: FC<IProps> = ({ children, cx = '', inModal = false }) => {
  return (
    <div
      className={cn(
        `${
          inModal ? 'bg-secondary/10' : 'bg-white'
        } rounded-[20px] shadow-shadow py-8 md:py-12 px-4 md:px-8 lg:px-12 ${cx}`
      )}
    >
      {children}
    </div>
  );
};

export default Wrapper;
