'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import { useTranslation } from 'react-i18next';
import { getSimilarMajors } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import Loading from '@/app/_components/Loading';
import Pagination from '@/app/_components/Pagination';
import Link from 'next/link';

const Page = () => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  // const parseData = data => {
  //   return data.map(v => {
  //     return [
  //       v?.national_number,
  //       i18n.language === 'ar' ? v?.full_name_ar : v?.full_name_en,
  //       i18n.language === 'ar'
  //         ? v?.certificate_type?.name_ar
  //         : v?.certificate_type?.name_en,
  //       i18n.language === 'ar'
  //         ? v?.original_gov?.name_ar
  //         : v?.original_gov?.name_en,
  //       i18n.language === 'ar'
  //         ? v?.residant_gov?.name_ar
  //         : v?.residant_gov?.name_en,

  //       v?.score === 'None' ? '' : v.score,
  //       i18n.language === 'ar'
  //         ? v?.university?.name_ar
  //         : v?.university?.name_en,
  //       i18n.language === 'ar' ? v?.major?.name_ar : v?.major?.name_en,
  //       i18n.language === 'ar' ? v?.gender?.name_ar : v?.gender?.name_en,
  //       i18n.language === 'ar' ? v?.religion?.name_ar : v?.religion?.name_en,
  //       v?.beneficiary,
  //       i18n.language === 'ar'
  //         ? v?.high_school_certificate?.name_ar
  //         : v?.high_school_certificate?.name_en,
  //       v?.phone_number
  //     ];
  //   });
  // };

  const parseData = (data, locale) => {
    // const groupedData = data.map(unv => {
    //   return [
    //     locale === 'ar' ? unv.university.name_ar : unv.university.name_en,
    //     unv.university.groups.map(group => group.code),
    //     unv.university.groups.map(group =>
    //       group.majors.map(major =>
    //         locale === 'ar' ? major.name_ar : major.name_en
    //       )
    //     )
    //   ];
    // });
    const groupedData = [
      [
        'Unversity name',
        { x: '1', y: '2' },
        {
          x: {
            x1: 'm1',
            x2: 'm2'
          },
          y: {
            y1: 'm3',
            y2: 'm4'
          }
        }
      ]
    ];
    console.log(groupedData);
    return groupedData;
  };

  const getSimilarMajorsData = async () => {
    setLoading(true);
    const response = await getSimilarMajors(
      (currentPage - 1) * pageSize,
      pageSize,
      locale
    );
    let parsedData = [];
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        parsedData = parseData(responseBody.results);
        setPageSize(5);
        setTotalCount(responseBody.count);
        setRows(parsedData);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
    return { parsedData };
  };

  useEffect(() => {
    getSimilarMajorsData();
  }, [currentPage]);

  return (
    <>
      {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <Loading w={'160px'} h={'160px'} />
        </div>
      ) : (
        <div className="grid grid-cols-12 p-5 gap-4">
          <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
            <span>
              <Image src="/home.png" width={25} height={25} alt="logo" />
            </span>
            <span className="px-2">{t('similarMajorsPageTitle')}</span>
          </div>
          <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
            <div className="flex flex-row gap-3">
              <Link
                href="similar-majors/groups"
                className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
              >
                {t('create')}
              </Link>
            </div>
            <Table
              rows={rows}
              columns={[t('university'), t('group'), t('major')]}
            />
            <Pagination
              totalCount={totalCount}
              pageSize={pageSize}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      )}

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
    </>
  );
};

export default Page;
