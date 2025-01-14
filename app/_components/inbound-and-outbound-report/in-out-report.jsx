'use client';

import Tab from '@/app/_components/tab/tab';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import InOutReportTable from './in-out-report-table';

const InOutReport = () => {
  const { t } = useTranslation(['translation']);
  const [tabData, setTabData] = useState();

  useEffect(() => {
    setTabData([
      {
        name: t('outer'),
        certificate_type: 1,
        componant: <InOutReportTable key={'outer'} certificate_type={1} />
      },
      {
        name: t('internal'),
        certificate_type: 4,
        componant: <InOutReportTable key={'internal'} certificate_type={4} />
      }
    ]);
  }, []);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
        <span>
          <Image src="/home.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('inboundAndOutboundReport')}</span>
      </div>
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        {tabData && <Tab tabs={tabData} />}
      </div>
    </div>
  );
};

export default InOutReport;
