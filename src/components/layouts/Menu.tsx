import { FC, memo, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Avatar, Menu as MenuAntd } from 'antd';
import { IoClose, IoWalletOutline } from 'react-icons/io5';
import { CgPlayListAdd, CgWorkAlt } from 'react-icons/cg';
import { VscChecklist } from 'react-icons/vsc';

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

  const { type, name, image } = user || {};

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
          key: 'products',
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
          icon: <VscChecklist className="!text-xl" />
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

    ...(['consultant', 'pre-consultant', 'user'].includes(type)
      ? [
          {
            key: '/dashboard/my-own-services',
            icon: <CgWorkAlt className="!text-xl" />,
            label: (
              <span className="text-base font-normal">
                {t('aside.myOwnServices')}
              </span>
            ),
            children: ['pre-consultant', 'user'].includes(type)
              ? [
                  {
                    key: '/dashboard/my-own-services/contract',
                    label: (
                      <NavLink
                        className={({ isActive }) =>
                          isActive ? 'font-semibold' : 'font-medium'
                        }
                        to="/dashboard/my-own-services/contract"
                      >
                        {t('aside.contract')}
                      </NavLink>
                    ),
                    icon: <IoIosList className="!text-xl" />
                  },
                  {
                    key: '/dashboard/my-own-services/completed',
                    label: (
                      <NavLink
                        className={({ isActive }) =>
                          isActive ? 'font-semibold' : 'font-medium'
                        }
                        to="/dashboard/my-own-services/completed"
                      >
                        {t('aside.completed') || 'Completed'}
                      </NavLink>
                    ),
                    icon: <VscChecklist className="!text-xl" />
                  }
                ]
              : [
                  {
                    key: '/dashboard/my-own-services/create',
                    label: (
                      <NavLink
                        className={({ isActive }) =>
                          isActive ? 'font-semibold' : 'font-medium'
                        }
                        to="/dashboard/my-own-services/create"
                      >
                        {t('aside.create')}
                      </NavLink>
                    ),
                    icon: <CgPlayListAdd className="!text-xl" />
                  },
                  {
                    key: '/dashboard/my-own-services/all',
                    label: (
                      <NavLink
                        className={({ isActive }) =>
                          isActive ? 'font-semibold' : 'font-medium'
                        }
                        to="/dashboard/my-own-services/all"
                      >
                        {t('aside.allServices') || 'All Services'}
                      </NavLink>
                    ),
                    icon: <IoIosList className="!text-xl" />
                  },
                  {
                    key: '/dashboard/my-own-services/contract',
                    label: (
                      <NavLink
                        className={({ isActive }) =>
                          isActive ? 'font-semibold' : 'font-medium'
                        }
                        to="/dashboard/my-own-services/contract"
                      >
                        {t('aside.contract')}
                      </NavLink>
                    ),
                    icon: <IoIosList className="!text-xl" />
                  },
                  {
                    key: '/dashboard/my-own-services/completed',
                    label: (
                      <NavLink
                        className={({ isActive }) =>
                          isActive ? 'font-semibold' : 'font-medium'
                        }
                        to="/dashboard/my-own-services/completed"
                      >
                        {t('aside.completed') || 'Completed'}
                      </NavLink>
                    ),
                    icon: <VscChecklist className="!text-xl" />
                  }
                ]
          }
        ]
      : [])
  ];

  const itemKeys = items
    .filter((item) => item !== null)
    .map((item) => item.key);

  const selectedKey =
    itemKeys
      .filter((key): key is string => key !== undefined)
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
            <span>PLUS</span>
            <span className="text-secondary">10</span>
          </p>
          <Avatar src={image} size={collapsed ? 50 : 90} shape="circle" />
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
          </div>
        </div>

        <button
          onClick={toggleClose}
          className=" lg:hidden absolute cursor-pointer z-50 ltr:-right-2 rtl:-left-2 top-14 rounded-full shadow-2xs grid place-items-center bg-primary text-white duration-300 hover:bg-secondary hover:text-white size-8 text-center"
        >
          <IoClose />
        </button>
        <div className="  ">
          {isMobileOrTablet ? (
            ''
          ) : (
            <button
              className="absolute cursor-pointer z-50 ltr:-right-4 rtl:-left-4 top-14 rounded-full shadow-2xs grid place-items-center bg-white duration-300 hover:bg-secondary hover:text-white size-8 text-center"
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
      <nav className=" pt-4 flex-grow overflow-y-auto flex flex-col= justify-center relative">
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
