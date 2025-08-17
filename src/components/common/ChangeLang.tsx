import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router';
import { Select } from 'antd';

const ChangeLang = () => {
  const { i18n } = useTranslation();
  const { language, changeLanguage } = i18n;
  const navigate = useNavigate();
  const location = useLocation();

  const changeLang = (lang?: string) => {
    if (changeLanguage) {
      if (lang) {
        changeLanguage(lang);
      }
      navigate(location, { replace: true });
    } else {
      console.error('changeLanguage function is not available');
    }
  };

  return (
    <>
      <Select
        options={[
          { label: 'english', value: 'en' },
          { label: 'arabic', value: 'ar' },
          { label: 'french', value: 'fr' },
        ]}
        className=" w-22 md:w-24 "
        onChange={changeLang}
        value={language}
      />
    </>
  );
};

export default ChangeLang;
