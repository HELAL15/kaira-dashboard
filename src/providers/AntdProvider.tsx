import { FC, ReactNode, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfigProvider } from 'antd';
import arEG from 'antd/locale/ar_EG';
import enUS from 'antd/locale/en_US';
import { colorPrimary, colorSecondary, font } from '../utils/constant';
import { ar, en } from 'yup-locales';
import { setLocale } from 'yup';

interface IProps {
  children: ReactNode;
}

const AntdProvider: FC<IProps> = ({ children }) => {
  const {
    i18n: { language: lang }
  } = useTranslation();

  const direction = lang === 'ar' ? 'rtl' : 'ltr';

  const yupLang = lang === 'ar' ? ar : en;

  useEffect(() => {
    setLocale(yupLang);
  }, [yupLang, lang]);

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
        locale={lang === 'ar' ? arEG : enUS}
      >
        {children}
      </ConfigProvider>
    </>
  );
};

export default AntdProvider;
