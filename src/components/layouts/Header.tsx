import { FC, memo } from 'react';
import ChangeLang from '../common/ChangeLang';
import Notifications from '../common/Notifications';
import { IoMenuOutline } from 'react-icons/io5';
import AdminDropdown from '../ui/AdminDropdown';
import BreadCrumb from '../ui/BreadCrumb';
import useToggle from '../../hooks/useToggle';
import { Drawer } from 'antd';
import Menu from './Menu';
import { useMediaQuery } from 'react-responsive';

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
const Header: FC<IProps> = () => {
  const [open, toggleOpen] = useToggle(false);

  const isMobileOrTablet = useMediaQuery({ query: '(max-width: 991px)' });

  return (
    <>
      <header className=" flex items-center rounded-ee-3xl justify-center max-lg:rounded-ee-4xl max-lg:rounded-es-4xl  z-20  py-1 ">
        <div className="container  ">
          <div className="flex items-center justify-between flex-wrap py-4 gap-2 md:gap-4  ">
            <div className="flex items-center gap-4">
              {isMobileOrTablet && (
                <div className="flex items-center gap-4 ">
                  <button
                    className="lg:hiddedn place-items-center cursor-pointer grid "
                    onClick={toggleOpen}
                  >
                    <i>
                      <IoMenuOutline className="text-3xl" />
                    </i>
                  </button>

                  <Drawer
                    closeIcon={false}
                    onClose={toggleOpen}
                    styles={{
                      body: {
                        padding: 0
                      }
                    }}
                    open={open}
                  >
                    <Menu setClose={(prev) => !prev} />
                  </Drawer>
                </div>
              )}
              <BreadCrumb />
            </div>

            <div className="flex items-center justify-end gap-2 md:gap-4">
              {/* lang changer comp  */}
              <ChangeLang />

              <Notifications />
              <AdminDropdown />
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default memo(Header);
