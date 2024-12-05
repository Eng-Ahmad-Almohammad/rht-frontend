'use client';
import React, { useState } from 'react';
// import initTranslations from '@/app/i18n';
import Image from 'next/image';
import Table from '@/app/_components/Table';
import AddPrioritiesModal from '@/app/_components/AddPrioritiesModal';
import { useTranslation } from 'react-i18next';

const users = [
  {
    action: '',
    username: 'AliAhmad',
    fullNameAr: 'أحمد علي',
    rankAr: 'مقدم'
  }
];

const Page = () => {
  const { t } = useTranslation(['settings']);

  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState(false);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
        <span>
          <Image src="/home.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('prioritiesPageTitle')}</span>
      </div>
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        <div className="flex flex-row gap-3">
          <button
            onClick={() => setOpen(!open)}
            className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
          >
            {t('create')}
          </button>
        </div>
        <Table
          rows={users}
          columns={['', t('governorate'), t('priority'), t('university')]}
        />
        <div className="flex justify-end mt-4">
          <nav className="flex items-center space-x-1">
            <button className="px-3 py-1 bg-gray-200 rounded-md">1</button>
            <button className="px-3 py-1 bg-gray-100">2</button>
            <button className="px-3 py-1 bg-gray-100">3</button>
            <button className="px-3 py-1 bg-gray-100">4</button>
            <button className="px-3 py-1 bg-gray-100">5</button>
          </nav>
        </div>
      </div>
      {open && (
        <AddPrioritiesModal
          setOpen={setOpen}
          open={open}
          added={added}
          setAdded={setAdded}
        />
      )}
    </div>
  );
};

export default Page;
