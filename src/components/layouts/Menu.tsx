import { FC, memo, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu as MenuAntd } from 'antd';
import { CgPlayListAdd } from 'react-icons/cg';
import { AiOutlineProduct } from 'react-icons/ai';

import type { MenuProps } from 'antd';
import { useTranslation } from 'react-i18next';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';
import { PiUsersThree } from 'react-icons/pi';

import { cn } from '../../lib/utils';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { IoIosList } from 'react-icons/io';
import { IoHomeOutline } from 'react-icons/io5';
import { MdOutlineAdminPanelSettings } from 'react-icons/md';
/**
 * ==> props interface
 */
interface IProps {
  collapsed?: boolean;
  toggleCollapsed?: () => void;
  setCollapsed?: (collapsed: boolean) => void;
  close?: boolean;
  toggleClose?: () => void;
  setClose: (close: boolean) => void;
}
type MenuItem = Required<MenuProps>['items'][number];

/**
 * ==> Component
 */
const Menu: FC<IProps> = ({ collapsed, toggleCollapsed, setClose }) => {
  const location = useLocation();

  const { data } = useSelector((state: RootState) => state?.user);
  const { user } = data || {};

  const { type } = user || {};

  useEffect(() => {
    setClose(false);
  }, [location, setClose]);

  const {
    t,
    i18n: { language }
  } = useTranslation();

  const items: MenuItem[] = [
    {
      key: '/',
      icon: <IoHomeOutline className="!text-xl" />,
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
      key: '1',
      icon: <MdOutlineAdminPanelSettings className="!text-xl" />,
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
      key: '2',
      icon: <PiUsersThree className="!text-xl" />,
      label: <span className="text-base font-normal">{t('aside.users')}</span>,
      children: [
        {
          key: '/users',
          label: (
            <NavLink
              className={({ isActive }) =>
                isActive ? 'font-semibold' : 'font-medium'
              }
              to="/users"
            >
              {t('aside.users')}
            </NavLink>
          ),
          icon: <IoIosList className="!text-xl" />
        },
        {
          key: '/users/create',
          label: (
            <NavLink
              className={({ isActive }) =>
                isActive ? 'font-semibold' : 'font-medium'
              }
              to="/users/create"
            >
              {t('aside.createUser') || 'Completed'}
            </NavLink>
          ),
          icon: <CgPlayListAdd className="!text-xl" />
        }
      ]
    },
    {
      key: '3',
      icon: <AiOutlineProduct className="!text-xl" />,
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

    ...(['consultant', 'pre-consultant', 'user'].includes(type) ? [] : [])
  ];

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
        </div>

        <button
          className="absolute cursor-pointer hidden z-50 ltr:-right-4 rtl:-left-4 top-10 rounded-full shadow-2xs lg:grid place-items-center bg-white duration-300 hover:bg-secondary hover:text-white size-8 text-center"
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
    </>
  );
};

export default memo(Menu);

// body: {
//   DEFAULT: "#F9FAFE",
//   secondary: "#FFFFFF",
// },
// primary: {
//   DEFAULT: "#247DBD",
//   light:'#EFFAFB',
//   hover: "#141414",
//   white: "#FFFFFF",
// },

// userIo:{
//   DEFAULT:'#0000000D',
// },
// p:{
//   DEFAULT:'#00000080'
// },

// accent: {
//   DEFAULT: "#333333",
//   hover: "#141414",
// },
// light: "#7B7B7B17",
// star: "#FFAD33",
