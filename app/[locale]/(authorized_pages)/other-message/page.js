'use client';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';

import OtherMessage from '@/app/_components/other-message/other-message';
import Tab from '@/app/_components/tab/tab';
import StudentsWithNoSms from '@/app/_components/other-message/studentsWithNoSms';
import { ToastContainer } from 'react-toastify';

const OtherMessagePage = () => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const [data, setData] = useState();

  useEffect(() => {
    setData([
      {
        name: t('sendOtherMessages'),
        certificate_type: 1,
        componant: <OtherMessage key={1} />
      },
      {
        name: t('studentsWithNoSms'),
        certificate_type: 3,
        componant: <StudentsWithNoSms key={3} />
      }
    ]);
  }, []);
  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
        <span>
          <Image src="/home.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('objectors')}</span>
      </div>
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        <Tab tabs={data} />
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={locale === 'ar'}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default OtherMessagePage;
