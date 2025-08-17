import { Modal, Spin } from 'antd';
import Button1 from '../../ui/Button';
import usePost from '../../../hooks/usePost';
import Loading from '../Loading/Loading';
import { useNavigate } from 'react-router';

type TDeleteActionModelProps = {
  open: boolean;
  portfolioId: number;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};
const DeleteActionModel = ({
  open,
  setOpen,
  portfolioId
}: TDeleteActionModelProps) => {
  const navigate = useNavigate();
  // const [loading, setLoading] = useState(false);
  const handleOk = () => {
    // setLoading(true);
    setTimeout(() => {
      // setLoading(false);
      setOpen(false);
    }, 3000);
  };
  const { mutate: deletePortfolio, isPending } = usePost({
    endpoint: `users/projects/${portfolioId}`,
    revalid: ['portfolios'],
    onSuccess: () => {
      navigate('/dashboard/profile/Portfolios');
    }
  });
  //close model
  const handleCancel = () => {
    setOpen(false);
  };
  // delete portfolio
  const handleDelete = () => {
    const formData = new FormData();
    formData.append('_method', 'DELETE');
    deletePortfolio(formData);
  };
  if (!open) return null;

  return (
    <>
      <Spin
        className="!h-screen !max-h-screen"
        spinning={isPending}
        indicator={<Loading cx="w-16 h-16" />}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 9999,
          backgroundColor: 'rgba(255, 255, 255, 0.6)'
        }}
      >
        <Modal
          open={open}
          // title="Title"
          onOk={handleOk}
          onCancel={handleCancel}
          footer={[
            <div className="flex  justify-center items-center gap-5 py-3">
              <Button1 title="DeletePortfolio" onClick={handleDelete} />
              <Button1
                title="CancelPortfolio"
                variant="warning"
                onClick={handleCancel}
              />
            </div>
          ]}
        >
          <div className="flex justify-center items-center flex-col gap-3">
            <div className="w-45 h-45 relative">
              <img
                src="/assets/images/portfolio/deletePortfolio.gif"
                alt="deletePortfolioImg"
                className="w-full h-full"
              />
            </div>
            <p className="text-[#545454] text-[27px] font-bold text-center">
              Are you sure ?
            </p>
            <p className="text-[16px]">You won't be able to revert this!</p>
          </div>
        </Modal>
      </Spin>
    </>
  );
};

export default DeleteActionModel;
