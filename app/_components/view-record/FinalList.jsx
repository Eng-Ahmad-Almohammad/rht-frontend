'use client';

import Tab from '@/app/_components/tab/tab';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import AcceptTransfers from '@/app/_components/final-result/AcceptTransfers';

const FinalList = ({ id }) => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();

  useEffect(() => {
    setData([
      {
        name: t('regular'),
        certificate_type: 1,
        componant: <AcceptTransfers key={1} certificate_type={1} id={id} />
      },
      {
        name: t('foreign'),
        certificate_type: 3,
        componant: <AcceptTransfers key={3} certificate_type={3} id={id} />
      },
      {
        name: t('repeated'),
        certificate_type: 2,
        componant: <AcceptTransfers key={2} certificate_type={2} id={id} />
      },
      {
        name: t('internal'),
        certificate_type: 4,
        componant: <AcceptTransfers key={4} certificate_type={4} id={id} />
      }
    ]);
  }, []);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        <Tab tabs={data} />
      </div>
    </div>
  );
};

export default FinalList;
