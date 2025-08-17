import { FC, memo } from 'react';
import { useMediaQuery } from 'react-responsive';
import ChangeLang from '../common/ChangeLang';
import Notifications from '../common/Notifications';
import { IoMenuOutline } from 'react-icons/io5';

/**
 * ==> props interface
 */
interface IProps {
  headerTitle?: string;
  collapsed?: boolean;
  toggleCollapsed: () => void;
  toggleClose: () => void;
}

/**
 * ==> Component
 */
const Header: FC<IProps> = ({ toggleClose }) => {
  const isMobileOrTablet = useMediaQuery({ query: '(max-width: 991px)' });

  return (
    <>
      <header className="  flex items-center sticky top-0 bg-white rounded-ee-3xl justify-center max-lg:rounded-ee-4xl max-lg:rounded-es-4xl  z-20  py-1 ">
        <div className="container  ">
          <div className="flex items-center justify-between flex-wrap py-4 gap-2 md:gap-4  ">
            <div className="flex items-center">
              {isMobileOrTablet && (
                <button
                  className="grid place-items-center cursor-pointer"
                  onClick={toggleClose}
                >
                  <i>
                    <IoMenuOutline className="text-3xl" />
                  </i>
                </button>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 md:gap-4">
              {/* lang changer comp  */}

              <ChangeLang />

              <Notifications />
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default memo(Header);
