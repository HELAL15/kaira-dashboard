import { Dropdown, message } from 'antd';
import { MenuProps } from 'antd/lib';
import { useTranslation } from 'react-i18next';
import { HiOutlineLogout } from 'react-icons/hi';
import { IoHomeOutline } from 'react-icons/io5';
import { Link, useNavigate } from 'react-router';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';
// import { useDispatch } from 'react-redux';

import { BsThreeDotsVertical } from 'react-icons/bs';
import { request } from '../../services/api/request';

const AdminDropdown = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  // const dispatch = useDispatch();

  const { mutate } = useMutation({
    mutationFn: () => request.post('user/logout'),
    onSuccess: (data) => {
      message.success(data?.data?.message);
      Cookies.remove('accessTokenAdmin');
      // dispatch(removeAdmin());
      // dispatch(removeOrg());
      navigate('/dashboard/login');
    },
    onError: (error) => {
      message.error(error.message || error.message);
      if (error instanceof AxiosError) {
        message.error(error.message || error.message);
      }
    }
  });

  const handleLogout = () => {
    mutate();
    // dispatch(removeAdmin());
    // dispatch(removeOrg());
    navigate('/login');
  };

  const items: MenuProps['items'] = [
    {
      key: '0',
      label: (
        <Link
          target="_blank"
          to={'/'}
          className="flex items-center gap-1 w-full"
        >
          <i className="text-xl">
            <IoHomeOutline />
          </i>
          <span className="text-sm">{t('website')}</span>
        </Link>
      )
    },
    {
      label: (
        <button
          onClick={handleLogout}
          className="flex gap-2 items-center w-full"
          type="button"
        >
          <i className="text-xl">
            <HiOutlineLogout />
          </i>
          <span className="text-sm">{t('logout')}</span>
        </button>
      ),
      key: '1'
    }
  ];

  return (
    <>
      <Dropdown
        className=" !bg-transparent hover:!bg-transparent cursor-pointer"
        overlayClassName="dashboard"
        menu={{ items }}
        placement="bottomRight"
        trigger={['click']}
        getPopupContainer={(trigger) => trigger.parentElement || document.body}
      >
        <span>
          <BsThreeDotsVertical className="text-2xl" />
        </span>
      </Dropdown>
    </>
  );
};

export default AdminDropdown;
