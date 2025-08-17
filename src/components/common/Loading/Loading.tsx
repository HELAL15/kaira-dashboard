import { cn } from '../../../lib/utils';

const Loading = ({ cx, mainCx }: { cx?: string; mainCx?: string }) => {
  return (
    <div
      className={cn(
        'col-span-3 h-full flex justify-center items-center min-h-[400px]',
        mainCx
      )}
    >
      <div
        className={cn(
          `w-28 h-28 border-4 border-gray-300 border-t-primary rounded-full animate-spin ${cx}`
        )}
      />
    </div>
  );
};
export default Loading;
