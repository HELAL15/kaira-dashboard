import { ReactNode } from 'react';
import videoLogin from '/assets/videos/plus10.mp4';

interface IProps {
  children?: ReactNode;
}

const AuthWrapper = ({ children }: IProps) => {
  return (
    <>
      <section className="rounded-3xl overflow-hidden shadow-shadow min-h-[500px] bg-white w-[90%] md:w-[70%] lg:w-4/5 grid grid-cols-1 lg:grid-cols-2 ">
        <div className="relative h-full w-full max-lg:hidden">
          <video
            autoPlay
            loop
            muted
            className="h-full w-full object-cover aspect-square"
          >
            <source src={videoLogin} type="video/mp4" />
          </video>

          {/* overlay */}
          <span className="absolute inset-0 bg-black opacity-40" />
        </div>
        <div className="py-6 px-6 md:px-8 lg:px-10 xl:px-12 h-full grid place-items-center">
          {children}
        </div>
      </section>
    </>
  );
};

export default AuthWrapper;
