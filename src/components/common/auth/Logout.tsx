import { Spin, Tooltip } from 'antd';
import useLogoutService from '../../../services/logout.service';
import { IoLogOutOutline } from 'react-icons/io5';
import { useTranslation } from 'react-i18next';
import getPlatform from '../../../utils/getPlatform';
import Loading from '../Loading/Loading';

const Logout = ({ collapsed }: { collapsed: boolean }) => {
  const { logout, isPending } = useLogoutService();
  const { t } = useTranslation();
  const platform = getPlatform();
  const payload = {
    platform: platform
  };
  return (
    <>
      <Spin
        className="!h-screen !max-h-screen !fixed top-0 left-0 !bg-white/50"
        spinning={isPending}
        indicator={<Loading cx="w-16 h-16 " />}
      >
        <button
          onClick={() => logout(payload)}
          disabled={isPending}
          className="text-primary mt-5 cursor-pointer flex items-center justify-center gap-2 mb-4 mx-auto"
        >
          <Tooltip title={t('aside.logout')}>
            <i className="text-2xl">
              <IoLogOutOutline />
            </i>
          </Tooltip>
          {!collapsed && t('aside.logout')}
        </button>
      </Spin>
    </>
  );
};

export default Logout;
