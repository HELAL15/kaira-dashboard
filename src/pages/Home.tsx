import { Link } from 'react-router';
import Table from '../components/common/Table';
import { useTranslation } from 'react-i18next';
// import BarChart from '../components/charts/BarChart';
// import LineChart from '../components/charts/LineChart';
// import PieChart from '../components/charts/PieChart';
// import PolarChart from '../components/charts/PolarChart';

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
      {/* <section>
        <div className="container grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="w-[500px]">
            <BarChart />
          </div>
          <div className="w-[500px]">
            <LineChart />
          </div>
          <div className="w-[500px]">
            <PieChart />
          </div>
          <div className="w-[500px]">
            <PolarChart />
          </div>
        </div>
      </section> */}
      <Table getMenu={getMenu} endPoint="consultations" />
    </>
  );
};

export default Home;
