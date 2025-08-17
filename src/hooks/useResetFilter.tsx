import { Dispatch, SetStateAction } from 'react';
type SetValueFunction = (name: string, value: any) => void;

const useResetFilter = (
  setValue: SetValueFunction,
  setOpen: Dispatch<SetStateAction<boolean>>,
  queryValue: string,
  setQueryEndpoint:Dispatch<SetStateAction<string>>,
  setLevel?: Dispatch<SetStateAction<number>>,
  setRange?: Dispatch<SetStateAction<[number, number]>>,
) => {

  const handleResetFilter = () => {
    setOpen(false);
    window.scrollTo({
      top: 400,
      behavior: 'smooth',
    });
    if(queryValue.includes("consultant") ){
          setValue('specializations', []);
          setValue('category', null);
          if (setLevel) setLevel(0);
          if (setRange) setRange([0, 0]);
    }else if(queryValue.includes("consultations") || queryValue.includes("home")){
            setValue("specializations", []);
            setValue("category", null);
            setValue("name", null);
            setValue("employment_types", []);
            setValue("price_range", '');
            setValue("time_frame", '');
    }
    setQueryEndpoint(queryValue);
  };

  return handleResetFilter;
};

export default useResetFilter;
