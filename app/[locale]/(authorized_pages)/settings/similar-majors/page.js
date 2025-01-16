'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { exportSimilarGroupsToExecl, getSimilarMajors } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import Pagination from '@/app/_components/Pagination';
import Link from 'next/link';
import Table from '@/app/_components/tables/Table';
import Button from '@/app/_components/button';
import LoadingOverlay from '@/app/_components/loading-overlay';

const Page = () => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const parseData = data => {
    return data.map(d => {
      const validMajors = d.majors.map(v => {
        return locale === 'ar'
          ? `${v.university.name_ar} / ${v.name_ar}`
          : `${v.university.name_en} / ${v.name_en}`;
      });
      return { code: d.code, majors: validMajors };
    });
  };

  const getSimilarMajorsData = async () => {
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

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Similar Majors.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      resolve();
    });
  };
  const handleExportExcel = async () => {
    const response = await exportSimilarGroupsToExecl(locale);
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
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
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
              className="text-center bg-primary-darkGreen text-white rounded-md hover:bg-primary-hoverDarkGreen disabled:bg-secondary-gray p-3 my-4 mx-2 min-w-24 group flex justify-center items-center  h-[42px] col-start-11 col-span-2"
            >
              {t('create')}
            </Link>
            <Button
              btnType="button"
              className="flex justify-center items-center  bg-primary-darkGreen min-w-24 h-[42px] text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen col-start-11 col-span-2"
              onClick={() => {
                setLoading(true);
                handleExportExcel();
              }}
            >
              {t('exportToExcel')}
            </Button>
          </div>
          <Table rows={rows} columns={[t('group'), t('major')]} />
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
  );
};

export default Page;
