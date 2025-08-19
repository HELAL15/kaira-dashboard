import { useTranslation } from 'react-i18next';
// import Section from '../../components/common/Section';
import Table from '../../components/common/Table';
import { Link } from 'react-router';

const Products = () => {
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
      {/* <Section>
      </Section> */}
      <Table getMenu={getMenu} endPoint="consultations" />
    </>
  );
};

export default Products;
