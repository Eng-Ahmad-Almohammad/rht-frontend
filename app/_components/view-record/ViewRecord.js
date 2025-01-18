'use client';

import Tab from '@/app/_components/tab/tab';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ToastContainer } from 'react-toastify';
import ProcessingSettings from './ProcessingSettings';
import ProcessingTransfers from './ProcessingTransfers';
import FinalList from './FinalList';
import SystemUser from './SystemUser';

const ViewRecord = ({ id }) => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();

  useEffect(() => {
    setData([
      {
        name: t('usersTransfers'),
        certificate_type: 1,
        componant: <SystemUser key={1} certificate_type={1} id={id} />
      },
      {
        name: t('transferSettings'),
        certificate_type: 3,
        componant: <ProcessingSettings key={3} year={id} />
      },
      {
        name: t('objectors'),
        certificate_type: 2,
        componant: <ProcessingTransfers key={2} certificate_type={2} />
      },
      {
        name: t('results'),
        certificate_type: 5,
        componant: <FinalList key={4} certificate_type={4} id={id} />
      }
    ]);
  }, []);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl py-6">
        <span>
          <Image src="/home.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('processingTransfers')}</span>
      </div>
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        <h1 className="text-black text-2xl font-bold text-center mb-12">
          {t('detailsForYear')} {id}
        </h1>
        <Tab tabs={data} />
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default ViewRecord;
