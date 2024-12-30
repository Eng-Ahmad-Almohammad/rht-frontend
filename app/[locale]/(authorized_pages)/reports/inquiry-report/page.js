'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { exportExeclInquiryReport, getInquiryReport } from '@/lib/actions';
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
  const [refresh, setRefresh] = useState(false);
  const [filter, setFilter] = useState({
    year: '',
    national_number: '',
    only_objected: '',
    only_son_of_martyr: '',
    limit: 100,
    offset: (currentPage - 1) * pageSize
  });
  const typeingTimeout = useRef(null);

  const parseData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push([
        v?.national_number || '',
        locale === 'ar' ? v?.full_name_ar || '' : v?.full_name_en || '',
        locale === 'ar'
          ? v?.original_gov?.name_ar || ''
          : v?.original_gov?.name_en || '',
        locale === 'ar'
          ? v?.high_school_certificate?.name_ar || ''
          : v?.high_school_certificate?.name_en || '',
        locale === 'ar'
          ? v?.certificate_type?.name_ar || ''
          : v?.certificate_type?.name_en || '',
        locale === 'ar'
          ? v?.residant_gov?.name_ar || ''
          : v?.residant_gov?.name_en || '',
        v?.score || '',
        locale === 'ar'
          ? v?.university?.name_ar || ''
          : v?.university?.name_en || '',
        locale === 'ar' ? v?.major?.name_ar || '' : v?.major?.name_en || '',
        locale === 'ar'
          ? `${v?.objection?.choice_one?.university?.name_ar ? `${v?.objection?.choice_one?.university?.name_ar} / ${v?.objection?.choice_one?.name_ar}` : ''}`
          : `${v?.objection?.choice_one?.university?.name_en ? `${v?.objection?.choice_one?.university?.name_en} / ${v?.objection?.choice_one?.name_en}` : ''}`,
        locale === 'ar'
          ? `${v?.objection?.choice_two?.university?.name_ar ? `${v?.objection?.choice_two?.university?.name_ar} / ${v?.objection?.choice_two?.name_ar}` : ''}`
          : `${v?.objection?.choice_two?.university?.name_en ? `${v?.objection?.choice_two?.university?.name_en} / ${v?.objection?.choice_two?.name_en}` : ''}`,
        locale === 'ar'
          ? `${v?.objection?.choice_three?.university?.name_ar ? `${v?.objection?.choice_three?.university?.name_ar} / ${v?.objection?.choice_three?.name_ar}` : ''}`
          : `${v?.objection?.choice_three?.university?.name_en ? `${v?.objection?.choice_three?.university?.name_en} / ${v?.objection?.choice_three?.name_en}` : ''}`,
        locale === 'ar'
          ? `${v?.objection?.choice_four?.university?.name_ar ? `${v?.objection?.choice_four?.university?.name_ar} / ${v?.objection?.choice_four?.name_ar}` : ''}`
          : `${v?.objection?.choice_four?.university?.name_en ? `${v?.objection?.choice_four?.university?.name_en} / ${v?.objection?.choice_four?.name_en}` : ''}`,
        v?.objection?.new_major
          ? locale === 'ar'
            ? `${v?.objection?.new_major?.university?.name_ar || ''} / ${v?.objection?.new_major?.name_ar || ''}`
            : `${v?.objection?.new_major?.university?.name_en || ''} / ${v?.objection?.new_major?.name_en || ''}`
          : '',
        v?.objection?.transfer_result_display
      ]);
    });
    return parsedData;
  };

  const fetchInquiryReport = async () => {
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
    const response = await getInquiryReport(filters, locale);
    let parsedData = [];
    if (response === null) {
      toast.error(t('somethingWentWring'));
      setLoading(false);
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
        setLoading(false);
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
      }
    }
    return { parsedData };
  };

  const handleSearch = (e, filterName) => {
    filter[filterName] = e.target.value;
    clearTimeout(typeingTimeout.current);
    typeingTimeout.current = setTimeout(() => {
      if (currentPage === 1) {
        setRefresh(pre => !pre);
      } else {
        setCurrentPage(1);
      }
    }, 500);
  };

  useEffect(() => {
    setLoading(true);
    if (filter['year'] === '' && filter['year'].trim() === '') {
      const currentYear = new Date().getFullYear();
      filter['year'] = currentYear;
    }
    filter['offset'] = (currentPage - 1) * pageSize;
    fetchInquiryReport();
  }, [refresh, currentPage]);

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Inquiry report.xlsx';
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
    const response = await exportExeclInquiryReport(filters, locale);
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
          <span className="px-2">{t('inquiryReport')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <div className="grid grid-cols-12 gap-2">
            <input
              type="search"
              placeholder={t('searchByNationalNumber')}
              className="border border-primary-darkGreen rounded-md p-2 w-full h-[42px] self-center col-start-1 col-span-3"
              onChange={e => {
                handleSearch(e, 'national_number');
              }}
            />
            <input
              type="search"
              placeholder={t('searchByYear')}
              className="border border-primary-darkGreen rounded-md p-2 w-full h-[42px] self-center col-start-4 col-span-3"
              onChange={e => {
                handleSearch(e, 'year');
              }}
            />
            <select
              id="searchByObjected"
              name="searchByObjected"
              className="border border-primary-darkGreen rounded-md p-2 w-full h-[42px] self-center col-start-7 col-span-2"
              defaultValue=""
              onChange={e => {
                handleSearch(e, 'only_objected');
              }}
            >
              <option value="">-- {t('searchByObjected')} --</option>
              <option value="false">{t('no')}</option>
              <option value="true">{t('yes')}</option>
            </select>
            <select
              id="searchBySonOfMartyr"
              name="searchBySonOfMartyr"
              className="border border-primary-darkGreen rounded-md p-2 w-full h-[42px] self-center col-start-9 col-span-2"
              defaultValue=""
              onChange={e => {
                handleSearch(e, 'only_son_of_martyr');
              }}
            >
              <option value="">-- {t('searchBySonOfMartyr')} --</option>
              <option value="false">{t('no')}</option>
              <option value="true">{t('yes')}</option>
            </select>
            <Button
              className="flex justify-center items-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md h-[42px] hover:bg-primary-hoverDarkGreen col-start-11 col-span-2"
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
              t('nationalNumber'),
              t('studentName'),
              t('originGovernorate'),
              t('secondaryBranch'),
              t('certificateType'),
              t('residenceGovernorate'),
              t('studentGPA'),
              t('acceptedUniversity'),
              t('acceptedSpecialization'),
              t('firstOption'),
              t('secondOption'),
              t('thirdOption'),
              t('fourthOption'),
              t('acceptableOption'),
              t('transferStatus')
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
