/* eslint-disable no-unused-vars */
'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Table from '@/app/_components/tables/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { getBadChoiceData } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import Loading from '@/app/_components/Loading';
import { signOut } from 'next-auth/react';
import Pagination from '@/app/_components/Pagination';

const Page = () => {
  const [rows, setRows] = useState([]);
  const { t } = useTranslation(['translation']);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const users = [
    {
      action: [
        <Link
          className="bg-primary-darkGreen text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
          href="/bad-choice/123456789/"
          key={'edit'}
        >
          {t('edit')}
        </Link>
      ],
      nationalNumber: '123456789',
      studentName: 'علي أحمد',
      certificateType: 'شهادة الثانوية العامة',
      originGovernorate: 'عمان',
      residenceGovernorate: 'الزرقاء',
      studentGPA: 94.5,
      acceptedSpecialization: 'علوم الحاسوب',
      gender: 'ذكر',
      religion: 'الإسلام',
      secondaryBranch: 'العلمي',
      firstOption: 'علوم الحاسوب',
      secondOption: 'الهندسة الكهربائية',
      thirdOption: 'الهندسة الميكانيكية',
      fourthOption: 'تكنولوجيا المعلومات',
      acceptableOption: 'علوم الحاسوب'
    }
  ];

  // const parseData = data => {
  //   const parsedData = [];
  //   data.map(v => {
  //     parsedData.push([
  //       // eslint-disable-next-line react/jsx-key
  //       [
  //         // eslint-disable-next-line react/jsx-key
  //         <div className="flex flex-col justify-end items-center gap-3">
  //           <Link
  //             className="bg-primary-darkGreen text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
  //             href={`/bad-choice/${v.id}/`}
  //             key={'edit'}
  //           >
  //             {t('edit')}
  //           </Link>
  //         </div>
  //       ],
  //       v?.accepted_student?.national_number,
  //       locale === 'ar'
  //         ? v?.accepted_student?.full_name_ar
  //         : v?.accepted_student?.full_name_en,
  //       locale === 'ar'
  //         ? v?.accepted_student?.original_gov?.name_ar
  //         : v?.accepted_student?.original_gov?.name_en,
  //       v?.accepted_student?.phone_number,
  //       locale === 'ar'
  //         ? v?.accepted_student?.residant_gov?.name_ar
  //         : v?.accepted_student?.residant_gov?.name_en,
  //       locale === 'ar'
  //         ? v?.accepted_student?.high_school_certificate?.name_ar
  //         : v?.accepted_student?.high_school_certificate?.name_en,
  //       v?.accepted_student?.score,
  //       locale === 'ar'
  //         ? v?.accepted_student?.university?.name_ar
  //         : v?.accepted_student?.university?.name_en,
  //       locale === 'ar'
  //         ? v?.accepted_student?.major?.name_ar
  //         : v?.accepted_student?.major?.name_en,
  //       locale === 'ar' ? v?.choice_one?.name_ar : v?.choice_one?.name_en,
  //       locale === 'ar' ? v?.choice_two?.name_ar : v?.choice_two?.name_en,
  //       locale === 'ar' ? v?.choice_three?.name_ar : v?.choice_three?.name_en,
  //       locale === 'ar' ? v?.choice_four?.name_ar : v?.choice_four?.name_en
  //     ]);
  //   });
  //   return parsedData;
  // };

  // eslint-disable-next-line require-await
  // const fetchBadChoiceData = async () => {
  //   const response = await getBadChoiceData(
  //     (currentPage - 1) * pageSize,
  //     pageSize
  //   );
  //   let parsedData = [];
  //   if (response === null) {
  //     toast.error(t('somethingWentWring'));
  //   } else {
  //     const { status, responseBody } = response;
  //     if (status === 401) {
  //       return signOut({ callbackUrl: '/login' });
  //     }
  //     if (status === 200) {
  //       setLoading(false);
  //       const { results } = responseBody;
  //       parsedData = parseData(results);
  //       setTotalCount(responseBody.count);
  //       setPageSize(parsedData.length);
  //       setRows(parsedData);
  //     } else if (status === 403) {
  //       toast.error(t('youDoNotHavePermission'));
  //     } else {
  //       toast.error(t('contactAdmin'));
  //     }
  //   }
  //   return { parsedData };
  // };

  // useEffect(() => {
  //   fetchBadChoiceData();
  // }, [currentPage]);

  return (
    <>
      {/* {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <Loading w={'160px'} h={'160px'} />
        </div>
      ) : ( */}
      <>
        <div className="grid grid-cols-12 p-5 gap-4">
          <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
            <span>
              <Image src="/home.png" width={25} height={25} alt="logo" />
            </span>
            <span className="px-2">{t('badChoiceList')}</span>
          </div>
          <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
            <div className="flex flex-row gap-3 justify-end">
              <Link
                href="/new-objected-student"
                className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
              >
                {t('exportToExcel')}
              </Link>
              <Link
                href="/new-objected-student"
                className="text-center  bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
              >
                {t('exportToPDF')}
              </Link>
            </div>
            <Table
              rows={users}
              columns={[
                '',
                t('nationalNumber'),
                t('studentName'),
                t('certificateType'),
                t('originGovernorate'),
                t('residenceGovernorate'),
                t('studentGPA'),
                t('acceptedSpecialization'),
                t('gender'),
                t('religion'),
                t('secondaryBranch'),
                t('firstOption'),
                t('secondOption'),
                t('thirdOption'),
                t('fourthOption'),
                t('acceptableOption')
              ]}
            />
            <Pagination
              totalCount={totalCount}
              pageSize={pageSize}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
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
      </>
      {/* )} */}
    </>
  );
};

export default Page;
