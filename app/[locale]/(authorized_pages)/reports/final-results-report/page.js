'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import 'react-toastify/dist/ReactToastify.css';
import Tab from '@/app/_components/tab/tab';
import FinalResultsReport from '@/app/_components/final-results-report/FinalResultsReport';

const Page = () => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();
  useEffect(() => {
    setData([
      {
        name: t('regular'),
        certificate_type: 1,
        componant: <FinalResultsReport key={1} certificate_type={1} />
      },
      {
        name: t('foreign'),
        certificate_type: 3,
        componant: <FinalResultsReport key={3} certificate_type={3} />
      },
      {
        name: t('repeated'),
        certificate_type: 2,
        componant: <FinalResultsReport key={2} certificate_type={2} />
      },
      {
        name: t('internal'),
        certificate_type: 4,
        componant: <FinalResultsReport key={4} certificate_type={4} />
      }
    ]);
  }, []);

  return (
    <>
      <div className="grid grid-cols-12 p-5 gap-4">
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('finalResultsReport')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <Tab tabs={data} />
        </div>
      </div>
    </>
  );
};
export default Page;
