import { Spin, Tooltip } from 'antd';
import useLogoutService from '../../../services/logout.service';
import { IoLogOutOutline } from 'react-icons/io5';
import { useTranslation } from 'react-i18next';

import Loading from '../Loading/Loading';

const Logout = ({ collapsed }: { collapsed: boolean }) => {
  const { handleLogout, isPending } = useLogoutService();
  const { t } = useTranslation();

  return (
    <>
      <Spin
        className="!h-screen !max-h-screen !fixed top-0 left-0 !bg-white/50"
        spinning={isPending}
        indicator={<Loading />}
      >
        <Tooltip title={t('aside.logout')}>
          <button
            onClick={handleLogout}
            disabled={isPending}
            className="text-red-500 cursor-pointer flex items-center justify-center gap-2"
          >
            <i className="text-2xl">
              <IoLogOutOutline />
            </i>
            {!collapsed && t('aside.logout')}
          </button>
        </Tooltip>
      </Spin>
    </>
  );
};

export default Logout;
