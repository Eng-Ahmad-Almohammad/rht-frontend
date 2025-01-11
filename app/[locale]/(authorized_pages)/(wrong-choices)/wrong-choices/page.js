'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Table from '@/app/_components/tables/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { getWrongChoice, wrongChoiceExportExcel } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import { signOut } from 'next-auth/react';
import Pagination from '@/app/_components/Pagination';
import LoadingOverlay from '@/app/_components/loading-overlay';

const Page = () => {
  const { t } = useTranslation(['translation']);
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [rows, setRows] = useState();
  const [filters, setFilters] = useState('');
  const [debouncedValue, setDebouncedValue] = useState(filters);

  const parseData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push([
        [
          <div
            key={v.id}
            className="flex flex-col justify-end items-center gap-3"
          >
            <Link
              className="bg-primary-darkGreen text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
              href={`/wrong-choice/${v.id}/`}
              key={'edit'}
            >
              {t('edit')}
            </Link>
          </div>
        ],
        v?.accepted_student?.national_number || '',
        locale === 'ar'
          ? v?.accepted_student?.full_name_ar || ''
          : v?.accepted_student?.full_name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.certificate_type?.name_ar || ''
          : v?.accepted_student?.certificate_type?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.original_gov?.name_ar || ''
          : v?.accepted_student?.original_gov?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.residant_gov?.name_ar || ''
          : v?.accepted_student?.residant_gov?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.major?.name_ar || ''
          : v?.accepted_student?.major?.name_en || '',
        v?.accepted_student?.score || '',
        locale === 'ar'
          ? v?.accepted_student?.gender?.name_ar || ''
          : v?.accepted_student?.gender?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.religion?.name_ar || ''
          : v?.accepted_student?.religion?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.high_school_certificate?.name_ar || ''
          : v?.accepted_student?.high_school_certificate?.name_en || '',
        locale === 'ar'
          ? `${v?.choice_one?.university?.name_ar ? `${v?.choice_one?.university?.name_ar} / ${v?.choice_one?.name_ar}` : ''}`
          : `${v?.choice_one?.university?.name_en ? `${v?.choice_one?.university?.name_en} / ${v?.choice_one?.name_en}` : ''}`,
        locale === 'ar'
          ? `${v?.choice_two?.university?.name_ar ? `${v?.choice_two?.university?.name_ar} / ${v?.choice_two?.name_ar}` : ''}`
          : `${v?.choice_two?.university?.name_en ? `${v?.choice_two?.university?.name_en} / ${v?.choice_two?.name_en}` : ''}`,
        locale === 'ar'
          ? `${v?.choice_three?.university?.name_ar ? `${v?.choice_three?.university?.name_ar} / ${v?.choice_three?.name_ar}` : ''}`
          : `${v?.choice_three?.university?.name_en ? `${v?.choice_three?.university?.name_en} / ${v?.choice_three?.name_en}` : ''}`,
        locale === 'ar'
          ? `${v?.choice_four?.university?.name_ar ? `${v?.choice_four?.university?.name_ar} / ${v?.choice_four?.name_ar}` : ''}`
          : `${v?.choice_four?.university?.name_en ? `${v?.choice_four?.university?.name_en} / ${v?.choice_four?.name_en}` : ''}`,

        locale === 'ar'
          ? `${v?.new_major?.name_ar ? `${v?.new_major?.university?.name_ar} / ${v?.new_major?.name_ar}` : ''}`
          : `${v?.new_major?.university?.name_en ? `${v?.new_major?.university?.name_en} / ${v?.new_major?.name_en}` : ''}`
      ]);
    });
    return parsedData;
  };

  const fetchWrongChoiceData = async () => {
    const response = await getWrongChoice(
      (currentPage - 1) * pageSize,
      pageSize,
      filters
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
        setLoading(false);
        const { results } = responseBody;
        parsedData = parseData(results);
        setTotalCount(responseBody.count);
        setPageSize(100);
        setRows(parsedData);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    return { parsedData };
  };
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(filters);
      setCurrentPage(0);
    }, 500);
    return () => {
      clearTimeout(handler);
    };
  }, [filters]);

  useEffect(() => {
    fetchWrongChoiceData();
    if (debouncedValue) {
      fetchWrongChoiceData();
    }
  }, [currentPage, debouncedValue]);

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'objected students.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      resolve();
    });
  };

  const handleExportExcel = async () => {
    const response = await wrongChoiceExportExcel();
    if (response.status === 401) {
      signOut();
      return;
    } else if (response.status === 200) {
      await createBlob(response.blob);
      setLoading(false);
    } else {
      setLoading(false);
      toast.error(t('contactAdmin'));
    }
  };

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
              <span className="px-2">{t('handleBadChoice')}</span>
            </div>
            <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
              <div className="flex flex-row gap-3 items-center justify-end">
                <input
                  type="search"
                  placeholder={t('searchByNationalNumber')}
                  className="border border-primary-darkGreen rounded-md p-2 w-full col-span-1 h-12 my-4"
                  onChange={e => setFilters(e.target.value)}
                />

                <button
                  className="text-center  bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
                  onClick={() => {
                    setLoading(true);
                    handleExportExcel();
                  }}
                >
                  {t('exportToExcel')}
                </button>
              </div>
              <Table
                rows={rows}
                columns={[
                  '',
                  t('nationalNumber'),
                  t('studentName'),
                  t('certificateType'),
                  t('originGovernorate'),
                  t('residenceGovernorate'),
                  t('acceptedSpecialization'),
                  t('studentGPA'),
                  t('gender'),
                  t('religion'),
                  t('secondaryBranch'),
                  t('firstOption'),
                  t('secondOption'),
                  t('thirdOption'),
                  t('fourthOption'),
                  t('newMajor')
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
      )}
    </>
  );
};
export default Page;
