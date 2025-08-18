import { FC, memo, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu as MenuAntd } from 'antd';
import { IoClose, IoWalletOutline } from 'react-icons/io5';
import { CgPlayListAdd, CgWorkAlt } from 'react-icons/cg';

import type { MenuProps } from 'antd';
import { useMediaQuery } from 'react-responsive';
import { useTranslation } from 'react-i18next';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';
import { RxDashboard } from 'react-icons/rx';
import { cn } from '../../lib/utils';
import Logout from '../common/auth/Logout';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { IoIosList } from 'react-icons/io';
/**
 * ==> props interface
 */
interface IProps {
  collapsed?: boolean;
  toggleCollapsed?: () => void;
  setCollapsed: (collapsed: boolean) => void;
  close?: boolean;
  toggleClose?: () => void;
  setClose: (close: boolean) => void;
}
type MenuItem = Required<MenuProps>['items'][number];

/**
 * ==> Component
 */
const Menu: FC<IProps> = ({
  collapsed,
  toggleClose,
  toggleCollapsed,
  setClose
}) => {
  const location = useLocation();

  const data = useSelector((state: RootState) => state.user);
  const { data: user } = data || {};

  const { type } = user || {};

  // const [selectedKey, setSelectedKey] = useState<string>(location.pathname);
  const isMobileOrTablet = useMediaQuery({ query: '(max-width: 991px)' });
  useEffect(() => {
    // setSelectedKey(location.pathname);
    setClose(false);
  }, [location, isMobileOrTablet, setClose]);

  const {
    t,
    i18n: { language }
  } = useTranslation();

  const items: MenuItem[] = [
    {
      key: '/',
      icon: <RxDashboard className="!text-xl" />,
      label: (
        <NavLink
          className={({ isActive }) =>
            `  ${isActive ? 'font-semibold' : 'font-medium'}`
          }
          to="/"
        >
          {t('aside.home')}
        </NavLink>
      )
    },
    {
      key: '/products',
      icon: <CgWorkAlt className="!text-xl" />,
      label: (
        <span className="text-base font-normal">{t('aside.products')}</span>
      ),
      children: [
        {
          key: '/products',
          label: (
            <NavLink
              className={({ isActive }) =>
                isActive ? 'font-semibold' : 'font-medium'
              }
              to="/products"
            >
              {t('aside.products')}
            </NavLink>
          ),
          icon: <IoIosList className="!text-xl" />
        },
        {
          key: '/products/create',
          label: (
            <NavLink
              className={({ isActive }) =>
                isActive ? 'font-semibold' : 'font-medium'
              }
              to="/products/create"
            >
              {t('aside.createProduct') || 'Completed'}
            </NavLink>
          ),
          icon: <CgPlayListAdd className="!text-xl" />
        }
      ]
    },
    {
      key: '/admins',
      icon: <CgWorkAlt className="!text-xl" />,
      label: <span className="text-base font-normal">{t('aside.admins')}</span>,
      children: [
        {
          key: '/admins',
          label: (
            <NavLink
              className={({ isActive }) =>
                isActive ? 'font-semibold' : 'font-medium'
              }
              to="/admins"
            >
              {t('aside.admins')}
            </NavLink>
          ),
          icon: <IoIosList className="!text-xl" />
        },
        {
          key: '/admins/create',
          label: (
            <NavLink
              className={({ isActive }) =>
                isActive ? 'font-semibold' : 'font-medium'
              }
              to="/admins/create"
            >
              {t('aside.createAdmin') || 'Completed'}
            </NavLink>
          ),
          icon: <CgPlayListAdd className="!text-xl" />
        }
      ]
    },

    {
      key: '/wallet',
      icon: <IoWalletOutline className="!text-xl" />,
      label: (
        <NavLink
          className={({ isActive }) =>
            ` ${isActive ? 'font-semibold' : 'font-medium '}`
          }
          to="/wallet"
        >
          {t('aside.wallet')}
        </NavLink>
      )
    },

    ...(['consultant', 'pre-consultant', 'user'].includes(type) ? [] : [])
  ];

  // const itemKeys = items
  //   .filter((item) => item !== null)
  //   .map((item) => item.key);
  // Helper function to extract all keys including children
  const getAllKeys = (menuItems: MenuItem[] = []): string[] => {
    const keys: string[] = [];

    menuItems.forEach((item) => {
      if (!item) return;

      if ('key' in item && typeof item.key === 'string') {
        keys.push(item.key);
      }

      if ('children' in item && Array.isArray(item.children)) {
        keys.push(...getAllKeys(item.children as MenuItem[]));
      }
    });

    return keys;
  };

  const allKeys = getAllKeys(items);

  const selectedKey =
    allKeys
      .filter((key) => location.pathname.startsWith(key))
      .sort((a, b) => b.length - a.length)[0] || '/';

  return (
    <>
      {/* <span>dd</span> */}
      <div className="logo  relative font-bold text-2xl py-3 px-3 mt-1  flex items-center justify-center">
        <div className="header flex-col flex items-center justify-center gap-3">
          <p
            className={cn(
              `  text-primary font-bold duration-300 w-full text-center ${
                collapsed ? 'text-lg' : 'text-4xl'
              }`
            )}
          >
            <span>KAIRA</span>
          </p>
          {/* <Avatar src={image} size={collapsed ? 50 : 90} shape="circle" />
          <div className=" text-center">
            <h2
              className={cn(
                `font-semibold ${collapsed ? 'text-sm ' : 'text-base '} `
              )}
            >
              {name}
            </h2>
            <p
              className={cn(
                ` text-gray-400 font-normal ${
                  collapsed ? 'text-xs' : 'text-sm'
                }`
              )}
            >
              {type}
            </p>
          </div> */}
        </div>

        <button
          onClick={toggleClose}
          className=" lg:hidden absolute cursor-pointer z-50 ltr:-right-2 rtl:-left-2 top-10 rounded-full shadow-2xs grid place-items-center bg-primary text-white duration-300 hover:bg-secondary hover:text-white size-8 text-center"
        >
          <IoClose />
        </button>
        <div className="  ">
          {isMobileOrTablet ? (
            ''
          ) : (
            <button
              className="absolute cursor-pointer z-50 ltr:-right-4 rtl:-left-4 top-10 rounded-full shadow-2xs grid place-items-center bg-white duration-300 hover:bg-secondary hover:text-white size-8 text-center"
              onClick={toggleCollapsed}
            >
              {collapsed ? (
                <i className="text-lg ">
                  {language === 'ar' ? <FaAngleLeft /> : <FaAngleRight />}
                </i>
              ) : (
                <i className="text-lg ">
                  {language === 'ar' ? <FaAngleRight /> : <FaAngleLeft />}
                </i>
              )}
            </button>
          )}
        </div>
      </div>
      <nav className=" pt-2 flex-grow overflow-y-auto  relative border-t border-gray-light">
        <MenuAntd
          selectedKeys={[selectedKey]}
          mode="inline"
          inlineCollapsed={collapsed}
          items={items}
          className="w-full !border-none"
        />
      </nav>
      {/* logout handler  */}
      <Logout collapsed={collapsed || false} />
    </>
  );
};

export default memo(Menu);
