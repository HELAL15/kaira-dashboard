import { FC, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface IProps {
  cx?: string;
  cxContainer?: string;
  children: ReactNode;
  container?: boolean;
}

const Section: FC<IProps> = ({
  cx = '',
  cxContainer = '',
  children,
  container = true
}) => {
  return (
    <>
      {container ? (
        <section className={cn(cx)}>
          <div className={cn('container', cxContainer)}>{children}</div>
        </section>
      ) : (
        <section className={cn(cx)}>{children}</section>
      )}
    </>
  );
};

export default Section;
