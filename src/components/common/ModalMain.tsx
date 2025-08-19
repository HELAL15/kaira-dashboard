import { Modal, Spin } from 'antd';
import Button from '../ui/Button';
import Loading from './Loading/Loading';

type ModalMainProps = {
  isToggle: boolean;
  toggle: () => void;
  children: React.ReactNode;
  responsive?: boolean;
  title?: string;
  footer?: boolean;
  confirm?: () => void;
  confirmLoading?: boolean;
} & React.ComponentProps<typeof Modal>;

const ModalMain = ({
  isToggle,
  toggle,
  children,
  responsive = false,
  title,
  footer = false,
  confirm,
  confirmLoading = false,
  ...rest
}: ModalMainProps) => {
  return (
    <Modal
      title={title}
      open={isToggle}
      maskClosable={true}
      destroyOnHidden
      onCancel={toggle}
      className="dashboard-modal"
      // onClose={toggle}
      footer={null}
      centered
      {...rest}
      width={
        responsive
          ? {
              xs: '90%',
              sm: '80%',
              md: '70%',
              lg: '75%',
              xl: '65%',
              xxl: '55%'
            }
          : '500px'
      }
    >
      <Spin
        spinning={confirmLoading}
        indicator={<Loading mainCx="!min-h-auto" cx="w-12 h-12" />}
        className="relative"
      >
        {children}

        {footer && (
          <div className="flex justify-end gap-2   mt-8">
            <Button
              title="cancel"
              type="button"
              cx="!px-7"
              disabled={confirmLoading}
              variant="outline"
              onClick={toggle}
            />
            <Button
              title="confirm"
              cx="!px-7 "
              type="button"
              onClick={confirm}
              disabled={confirmLoading}
            />
          </div>
        )}
      </Spin>
    </Modal>
  );
};

export default ModalMain;
