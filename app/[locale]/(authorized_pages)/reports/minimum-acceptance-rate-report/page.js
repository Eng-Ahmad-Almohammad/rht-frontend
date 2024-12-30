/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import {
  exportExeclLeastApprovalReport,
  getLeastApprovalReport
} from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import { signOut } from 'next-auth/react';
import Pagination from '@/app/_components/Pagination';
import LoadingOverlay from '@/app/_components/loading-overlay';

const Page = () => {
  const { t } = useTranslation(['translation']);
  const [loading, setLoading] = useState(false);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    year: ''
  });
  const [debouncedValue, setDebouncedValue] = useState(filters);

  const [rows, setRows] = useState();
  const parseData = data => {
    const parsedData = [];
    data?.map(v => {
      parsedData.push([
        v?.least_accepted_score || '',
        locale === 'ar' ? v?.name_ar || '' : v?.name_en || '',
        locale === 'ar'
          ? v?.university?.name_ar || ''
          : v?.university?.name_en || ''
      ]);
    });
    return parsedData;
  };

  const fetchLeastApprovalReport = async () => {
    const response = await getLeastApprovalReport(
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
      setCurrentPage(1);
    }, 1000);
    return () => {
      clearTimeout(handler);
    };
  }, [filters]);

  useEffect(() => {
    fetchLeastApprovalReport();
    if (debouncedValue) {
      fetchLeastApprovalReport();
    }
  }, [currentPage, debouncedValue]);

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'minimum acceptance rate report.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      resolve();
    });
  };

  const handleExportExcel = async () => {
    const response = await exportExeclLeastApprovalReport(filters);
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
              <span className="px-2">{t('minimumAcceptanceRateReport')}</span>
            </div>
            <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
              <div className="flex flex-row gap-3 items-center">
                <input
                  type="search"
                  placeholder={t('searchByYear')}
                  className="border border-primary-darkGreen rounded-md p-2 w-full col-span-1 h-12 my-4"
                  onChange={e =>
                    setFilters({
                      year: e.target.value
                    })
                  }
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
                columns={[t('minimumGPA'), t('major'), t('university')]}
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
