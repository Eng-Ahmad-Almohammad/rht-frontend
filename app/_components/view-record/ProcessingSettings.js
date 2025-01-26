'use client';

import Tab from '@/app/_components/tab/tab';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ToastContainer } from 'react-toastify';
import ProcessSettingTable from './process-setting-table';
import ProcessSettingInnerTable from './process-setting-inner-table';

const ProcessingSettings = ({ year }) => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();

  useEffect(() => {
    setData([
      {
        name: t('regular'),
        certificate_type: 1,
        componant: (
          <ProcessSettingTable key={1} certificate_type={1} year={year} />
        )
      },
      {
        name: t('foreign'),
        certificate_type: 3,
        componant: (
          <ProcessSettingTable key={3} certificate_type={3} year={year} />
        )
      },
      {
        name: t('repeated'),
        certificate_type: 2,
        componant: (
          <ProcessSettingTable key={2} certificate_type={2} year={year} />
        )
      },
      {
        name: t('internal'),
        certificate_type: 4,
        componant: (
          <ProcessSettingInnerTable key={4} certificate_type={4} year={year} />
        )
      }
    ]);
  }, []);

  return (
    <div className="grid grid-cols-12 p-5 gap-4 mt-6">
      <div className="bg-white col-start-1 col-span-12 rounded-md  ">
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

export default ProcessingSettings;
