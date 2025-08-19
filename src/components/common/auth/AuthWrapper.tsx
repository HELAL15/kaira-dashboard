import { ReactNode } from 'react';

interface IProps {
  children?: ReactNode;
}

const AuthWrapper = ({ children }: IProps) => {
  return (
    <>
      <section className="rounded-3xl overflow-hidden shadow-shadow  bg-white w-[90%] md:w-[70%] lg:w-[40%]  ">
        <div className="py-12 px-6 md:px-8 lg:px-10 xl:px-12 h-full grid place-items-center">
          {children}
        </div>
      </section>
    </>
  );
};

export default AuthWrapper;
