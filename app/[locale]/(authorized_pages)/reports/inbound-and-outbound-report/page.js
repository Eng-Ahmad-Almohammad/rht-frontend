'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { exportExeclInOutReport, getInOutReport } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import { signOut } from 'next-auth/react';
import Pagination from '@/app/_components/Pagination';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';

const Page = () => {
  const { t } = useTranslation(['translation']);
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [rows, setRows] = useState();
  const [filter, setFilter] = useState({
    year: '',
    code: ''
  });
  const typeingTimeout = useRef(null);

  const parseData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push([
        `${v?.university_name} : ${v?.name_en}` || '',
        v?.total_in_sum || 0,
        v?.total_out_sum || 0,
        v?.total_seats_seat || 0,
        v?.total_seats_seat - v?.total_in_sum + v?.total_out_sum || 0,
        v?.total_in_sum - v?.total_out_sum || 0
      ]);
    });
    setRows(parsedData);
    return parsedData;
  };

  const fetchInOutReport = async () => {
    let filters = '?';
    Object.keys(filter).map((item, index) => {
      if (filter[item] !== '' && String(filter[item]).trim() !== '') {
        if (index === 0) {
          filters += `${item}=${filter[item]}`;
        } else {
          filters += `&${item}=${filter[item]}`;
        }
      }
    });
    const response = await getInOutReport(
      filters,
      (currentPage - 1) * pageSize,
      pageSize
    );
    let parsedData = [];
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut();
      }
      if (status === 200) {
        setLoading(false);
        const { results } = responseBody;
        parsedData = parseData(results);
        setTotalCount(responseBody.count);
        setPageSize(100);
        setRows(parsedData);
        setLoading(false);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setLoading(false);
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
      }
    }
    return { parsedData };
  };

  const handleSearch = (e, inputName) => {
    filter[inputName] = e.target.value;
    clearTimeout(typeingTimeout.current);
    typeingTimeout.current = setTimeout(() => {
      setLoading(true);
      fetchInOutReport();
    }, 500);
  };

  useEffect(() => {
    if (filter['year'] === '' && filter['year'].trim() === '') {
      const currentYear = new Date().getFullYear();
      filter['year'] = currentYear;
    }
    fetchInOutReport();
  }, [currentPage]);

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Inbound and outbound report.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      resolve();
    });
  };

  const handleExportExcel = async () => {
    let filters = '?';
    Object.keys(filter).map((item, index) => {
      if (filter[item] !== '' && String(filter[item]).trim() !== '') {
        if (index === 0) {
          filters += `${item}=${filter[item]}`;
        } else {
          filters += `&${item}=${filter[item]}`;
        }
      }
    });
    setFilter(filter);
    const response = await exportExeclInOutReport(filters);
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
          <span className="px-2">{t('inboundAndOutboundReport')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <div className="flex flex-row items-center gap-5">
            <input
              type="search"
              placeholder={t('searchByYear')}
              className="border border-primary-darkGreen rounded-md p-2 w-full h-[42px] self-center col-start-1 col-span-10"
              onChange={e => {
                handleSearch(e, 'year');
              }}
            />
            <input
              type="search"
              placeholder={t('searchByMajorCode')}
              className="border border-primary-darkGreen rounded-md p-2 w-full h-[42px] self-center col-start-1 col-span-10"
              onChange={e => {
                handleSearch(e, 'code');
              }}
            />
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
          <Table
            rows={rows}
            columns={[
              t('major'),
              t('inbound'),
              t('outbound'),
              t('totalNumberSeats'),
              t('remainingSeats'),
              t('inbound') + '  -  ' + t('outbound')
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
  );
};
export default Page;
