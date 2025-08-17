import Heading from '../../components/common/Heading';
import WalletCard from '../../components/common/wallet/WalletCard';
import PaymentCard from '../../components/common/wallet/PaymentCard';
import useFetch from '../../hooks/useFetch';
import { FieldValues } from 'react-hook-form';
// import dummyIcon from '/assets/images/dummy.png';
import Loading from '../../components/common/Loading/Loading';
import { Empty, Skeleton } from 'antd';
import ChargeWallet from '../../components/common/wallet/ChargeWallet';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Wallet = () => {
  const { t } = useTranslation();
  const [walletId, setWalletId] = useState(1);

  const { data: history, isLoading } = useFetch({
    endpoint: 'wallet/history',
    keys: ['wallet']
  });
  const balance = history?.data?.balance;

  const { data: payments, isLoading: isHistoryLoading } = useFetch({
    endpoint: `wallet/show/${walletId}`,
    keys: ['payments', walletId]
  });
  const payment = payments?.data?.wallet;

  return (
    <>
      <Heading title="wallet" modal modalBody={<ChargeWallet />} />

      {isLoading ? (
        <div className="h-[80dvh] grid place-items-center">
          <Loading cx="w-18 h-18" />
        </div>
      ) : balance?.length === 0 ? (
        <div className="py-10">
          <Empty />
        </div>
      ) : (
        <>
          <section>
            <div className="container-fluid">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ">
                {/* {isLoading &&
              Array.from({ length: 5 }).map((_, index) => (
                <WalletCard
                  key={index}
                  icon={dummyIcon}
                  price="0"
                  title="dummy"
                />
              ))} */}
                {balance &&
                  balance.map((item: FieldValues) => {
                    const { id } = item;
                    return (
                      <WalletCard
                        onClick={() => setWalletId(id)}
                        walletId={walletId}
                        key={id}
                        item={item}
                      />
                    );
                  })}
              </div>
            </div>
          </section>
          <section>
            <div className="container-fluid">
              <h3 className="text-lg font-semibold mb-8">
                {t('heading.history')}
              </h3>
              <ul className="space-y-4">
                {isHistoryLoading &&
                  Array.from({ length: 2 }).map((_, index) => (
                    <Skeleton active key={index} />
                  ))}
                {payment &&
                  payment?.map((item: FieldValues) => {
                    return <PaymentCard key={item.id} payment={item} />;
                  })}
                {payment && payment?.length === 0 && (
                  <div className="text-center text-gray-500 py-6">
                    <Empty />
                  </div>
                )}
              </ul>
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default Wallet;
