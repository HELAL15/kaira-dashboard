import { FieldValues } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
// import Button from '../../ui/Button';

const PaymentCard = ({ payment }: FieldValues) => {
  const { PaymentMethod, type, reason_type, total, date, time } = payment || {};
  const { title, image } = PaymentMethod || {};
  const { t } = useTranslation();
  return (
    <>
      <li className="flex items-center justify-between flex-wrap gap-6 bg-white px-6 py-8 rounded-lg shadow-shadow">
        <img src={image} alt={title} className="w-12 h-12 object-contain" />
        <div className="space-y-1">
          <p className="text-sm font-semibold">{t('paymentReason')}</p>
          <p className="text-sm text-gray-500">{reason_type}</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">{t('paymentType')}</p>
          <p className="text-sm text-gray-500">{type}</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">{t('date')}</p>
          <p className="text-sm text-gray-500">{date}</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">{t('time')}</p>
          <p className="text-sm text-gray-500">{time}</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">{t('subtotal')}</p>
          <p className="text-sm text-gray-500">{total}</p>
        </div>
        {/* <Button type="button" title="details" cx="!rounded-full" /> */}
      </li>
    </>
  );
};

export default PaymentCard;
