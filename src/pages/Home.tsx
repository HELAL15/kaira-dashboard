import { Link } from 'react-router';
import Table from '../components/common/Table';
import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t } = useTranslation();

  const getMenu = (id: string) => [
    {
      key: '1',
      label: <Link to={`${id}`}>{t('actions.show')}</Link>
    },
    {
      key: '2',
      label: ''
    }
  ];

  return (
    <>
      <Table getMenu={getMenu} endPoint="consultations" />
    </>
  );
};

export default Home;
