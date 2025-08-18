import { cn } from '../../../lib/utils';

const Loading = ({ cx, mainCx }: { cx?: string; mainCx?: string }) => {
  return (
    <div
      className={cn(
        'col-span-3 h-full flex justify-center items-center ',
        mainCx
      )}
    >
      <div
        className={cn(
          `w-12 h-12 border-4 border-gray-300 border-t-primary rounded-full animate-spin ${cx}`
        )}
      />
    </div>
  );
};
export default Loading;
