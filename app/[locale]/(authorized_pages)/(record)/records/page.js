'use client';
import React, { useEffect, useState } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import Image from 'next/image';
import Link from 'next/link';
import Table from '@/app/_components/tables/Table';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { getAllRecordYears } from '@/lib/actions';
import { signOut } from 'next-auth/react';
import LoadingOverlay from '@/app/_components/loading-overlay';

const Page = () => {
  const { t } = useTranslation(['translation']);
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState();

  const parseData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push([
        v?.year || '',
        [
          <div
            key={v.year}
            className="flex flex-col justify-end items-center gap-3"
          >
            <Link
              className="bg-primary-darkGreen text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
              href={`/record/${v.year}/`}
              key={'view'}
            >
              {t('view')}
            </Link>
          </div>
        ]
      ]);
    });
    setRows(parsedData);
    return parsedData;
  };

  const fetchAllYearData = async () => {
    setLoading(true);
    const response = await getAllRecordYears();
    let parsedData = [];
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setLoading(false);
        parsedData = parseData(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    return { parsedData };
  };

  useEffect(() => {
    fetchAllYearData();
  }, []);

  return (
    <>
      {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <LoadingOverlay w={'160px'} h={'160px'} />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-12 p-5 gap-4">
            <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
              <span>
                <Image src="/home.png" width={25} height={25} alt="logo" />
              </span>
              <span className="px-2">{t('theRecord')}</span>
            </div>
            <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
              <Table rows={rows} columns={[t('year'), '']} />
            </div>
          </div>
        </>
      )}
    </>
  );
};
export default Page;
