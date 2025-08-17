import { FC, memo, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import LinkButton from '../ui/LinkButton';
import Button from '../ui/Button';
import useGoBack from '../../utils/helpers/GoBack';
import Section from './Section';

/**
 * ==> props interface
 */
interface IProps {
  title?: string;
  text?: string;
  href?: string;
  modal?: boolean;
  modalTitle?: string;
  icon?: ReactNode;
  formAction?: ReactNode;
  responsive?: boolean;
  body?: ReactNode;
  hasBack?: boolean;
  modalBody?: ReactNode;
}

/**
 * ==> Component
 */
const Heading: FC<IProps> = ({
  title,
  text,
  href = '',
  modal = false,
  modalBody = null,
  body = null,
  hasBack
}) => {
  const { t } = useTranslation();
  const goBack = useGoBack();

  // for modal

  return (
    <>
      <Section cx="!mb-0">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">{t(`heading.${title}`)}</h1>
          {text && <LinkButton title={'add'} href={href} />}

          {hasBack && (
            <div className="flex items-center gap-2 ">
              {body && body}
              {hasBack && (
                <Button type="button" title="back" outline onClick={goBack} />
              )}
            </div>
          )}

          {modal && <>{modalBody}</>}
        </div>
      </Section>
    </>
  );
};

export default memo(Heading);
