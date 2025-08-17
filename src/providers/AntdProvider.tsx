import { FC, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfigProvider } from 'antd';
import arEG from 'antd/locale/ar_EG';
import enUS from 'antd/locale/en_US';
import frFR from 'antd/locale/fr_FR';
import { colorPrimary, colorSecondary, font } from '../utils/constant';

interface IProps {
  children: ReactNode;
}

const AntdProvider: FC<IProps> = ({ children }) => {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const direction = lang === 'ar' ? 'rtl' : 'ltr';

  const theme = {
    token: {
      colorPrimary: colorPrimary,
      colorSecondary: colorSecondary,
      borderRadius: 10,
      fontFamily: font
    }
  };

  return (
    <>
      <ConfigProvider
        theme={theme}
        direction={direction}
        locale={
          lang === 'ar'
            ? arEG
            : lang === 'en'
            ? enUS
            : lang === 'fr'
            ? frFR
            : enUS
        }
      >
        {children}
      </ConfigProvider>
    </>
  );
};

export default AntdProvider;
