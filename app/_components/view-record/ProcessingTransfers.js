'use client';

import Tab from '@/app/_components/tab/tab';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import ObjectedTransfers from './objected-transfers';

const ProcessingTransfers = () => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setData([
      {
        name: t('regular'),
        certificate_type: 1,
        componant: <ObjectedTransfers key={1} certificate_type={1} />
      },
      {
        name: t('foreign'),
        certificate_type: 3,
        componant: <ObjectedTransfers key={3} certificate_type={3} />
      },
      {
        name: t('repeated'),
        certificate_type: 2,
        componant: <ObjectedTransfers key={2} certificate_type={2} />
      },
      {
        name: t('internal'),
        certificate_type: 4,
        componant: <ObjectedTransfers key={4} certificate_type={4} />
      }
    ]);
  }, []);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        <Tab tabs={data} />
      </div>
    </div>
  );
};

export default ProcessingTransfers;
