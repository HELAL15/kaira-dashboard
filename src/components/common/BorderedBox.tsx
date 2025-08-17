import { useTranslation } from 'react-i18next';

interface IProps {
  title?: string;
  desc?: string;
}

const BorderedBox = ({ title = '', desc }: IProps) => {
  const { t } = useTranslation();
  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold">{t(title)}</h3>
      <p className="rounded-rounded py-5 px-4 border border-gray-light">
        {desc}
      </p>
    </div>
  );
};

export default BorderedBox;
