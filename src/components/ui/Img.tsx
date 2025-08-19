import { FC } from 'react';
import { cn } from '../../lib/utils';

interface IProps {
  alt?: string;
  src: string;
  cx?: string;
  loading?: 'lazy' | 'eager' | undefined;
}

const Img: FC<IProps> = ({
  alt = '',
  src = '',
  cx = 'size-10',
  loading = 'lazy',
  ...rest
}) => {
  return (
    <img
      className={cn(cx)}
      src={src}
      alt={alt}
      loading={loading}
      draggable="false"
      {...rest}
    />
  );
};

export default Img;
