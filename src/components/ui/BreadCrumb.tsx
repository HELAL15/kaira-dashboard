import { Breadcrumb } from 'antd';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { MdKeyboardArrowRight } from 'react-icons/md';
import { useLocation } from 'react-router';
import { Link } from 'react-router-dom';

/**
 * ==> Component
 */
const BreadCrumb = () => {
  const { t } = useTranslation();
  const location = useLocation();

  // const baseUrl = location.pathname.startsWith('/') ? '/' : '/';

  // const pathSnippets = location.pathname
  //   .replace(baseUrl, '')
  //   .split('/')
  //   .filter((i) => i);

  // const breadcrumbItems = pathSnippets.map((snippet, index) => {
  //   const url = `/${baseUrl}/${pathSnippets.slice(0, index + 1).join('/')}`;
  //   const isCurrentPage = index === pathSnippets.length - 1;

  //   // Check if the snippet is a number
  //   const isNumber = !isNaN(Number(snippet));

  //   return {
  //     title: isCurrentPage ? (
  //       <span className="max-sm:text-sm text-sm !text-primary font-semibold">
  //         {isNumber ? snippet : t(`breadcrumb.${snippet}`)}
  //       </span>
  //     ) : (
  //       <Link
  //         className="max-sm:text-sm text-sm font-normal !text-primary hover:!text-primary-hover duration-300"
  //         to={url}
  //       >
  //         {isNumber ? snippet : t(`breadcrumb.${snippet}`)}
  //       </Link>
  //     )
  //   };
  // });

  const pathSnippets = location.pathname.split('/').filter((i) => i);

  const breadcrumbItems = pathSnippets.map((snippet, index) => {
    const url = `/${pathSnippets.slice(0, index + 1).join('/')}`;
    const isCurrentPage = index === pathSnippets.length - 1;

    const isNumber = !isNaN(Number(snippet));

    return {
      title: isCurrentPage ? (
        <span className="max-sm:text-sm text-sm !text-primary font-semibold">
          {isNumber ? snippet : t(`breadcrumb.${snippet}`)}
        </span>
      ) : (
        <Link
          className="max-sm:text-sm text-sm font-normal !text-primary hover:!text-primary-hover duration-300"
          to={url}
        >
          {isNumber ? snippet : t(`breadcrumb.${snippet}`)}
        </Link>
      )
    };
  });

  return (
    <Breadcrumb
      separator={
        <MdKeyboardArrowRight className=" text-xl md:text-2xl rtl:-scale-100 " />
      }
      items={[
        {
          title: (
            <Link
              className="max-sm:text-sm text-base font-normal !text-primary hover:!text-primary-hover duration-300 "
              to={'/'}
            >
              {t('breadcrumb.home')}
            </Link>
          )
        },
        ...breadcrumbItems
      ]}
    />
  );
};

export default memo(BreadCrumb);
