import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { GiProgression } from 'react-icons/gi';
import { LuPlus } from 'react-icons/lu';

type TArrStatistics = {
  number: number;
  title: string;
};
const Statistics = () => {
  const {
    t,
   } = useTranslation();
  const arrStatistics = useMemo(() => 
           t('heading.statistics', { returnObjects: true }), 
     [t]) as TArrStatistics[];
  return (
    <div className="cursor-pointer grid gap-7 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full ">
      {arrStatistics.map((item: TArrStatistics, index: number) => (
        <div
          key={index}
          className=" hover:shadow-[0_2px_4px_0_rgba(156,163,175,0.5)] w-full bg-white h-32  flex items-center  rounded-3xl px-3"
        >
          {/* infos */}
          <div className="flex flex-col w-full">
            <div className="flex items-center text-[36px] text-[#244034]">
              <h3>{item?.number}K</h3>
              <LuPlus size={36} className="text-primary" />
            </div>
            <h2 className="text-[#00000080] text-[16px] w-full ">{item?.title}</h2>
          </div>
          {/* icons  */}
          <div className="w-12 h-12 rounded-full flex justify-center items-center bg-primary flex-none">
            <GiProgression fill="white" size={20} />
          </div>
        </div>

      ))}
    </div>
  );
};

export default Statistics;
