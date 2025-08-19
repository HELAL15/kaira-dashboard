import { Dropdown } from 'antd';
import { MenuProps } from 'antd/lib';
import { useTranslation } from 'react-i18next';
import { IoHomeOutline } from 'react-icons/io5';
import { Link } from 'react-router';

import DummyAvatar from '/assets/images/dummy-user.webp';

import Logout from '../common/auth/Logout';
import Img from './Img';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { useMemo } from 'react';

const AdminDropdown = () => {
  const { t } = useTranslation();

  const { data } = useSelector((state: RootState) => state?.user);

  const memoizedUser = useMemo(() => {
    return data;
  }, [data]);

  const { name, email, image } = memoizedUser || {};

  const items: MenuProps['items'] = [
    {
      label: (
        <Link to={'/profile'} className="block">
          <p>{name}</p>
          <p className="text-gray">{email}</p>
        </Link>
      ),
      key: '0'
    },
    {
      key: '1',
      label: (
        <Link
          target="_blank"
          to={'/'}
          className="flex items-center gap-1 w-full py-1"
        >
          <i className="text-xl">
            <IoHomeOutline />
          </i>
          <span className="text-sm">{t('website')}</span>
        </Link>
      )
    },

    {
      type: 'divider'
    },
    {
      key: '2',
      label: <Logout collapsed={false} />
    }
  ];

  return (
    <>
      <Dropdown
        className=" !bg-transparent hover:!bg-transparent cursor-pointer"
        overlayClassName="dashboard min-w-[180px] "
        menu={{ items }}
        placement="bottomRight"
        trigger={['click']}
        getPopupContainer={(trigger) => trigger.parentElement || document.body}
      >
        <button className="size-10 rounded-full border border-gray-light">
          <Img
            cx="rounded-full object-cover size-full"
            src={image || DummyAvatar}
            loading="eager"
            alt="admin avatar"
          />
        </button>
      </Dropdown>
    </>
  );
};

export default AdminDropdown;
