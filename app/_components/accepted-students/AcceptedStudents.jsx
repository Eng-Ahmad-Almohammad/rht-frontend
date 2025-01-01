'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import {
  recoveryStudents,
  getAcceptedStudents,
  getConfigurations
} from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import { useTranslation } from 'react-i18next';
import Pagination from '@/app/_components/Pagination';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';
import RejectMessage from './reject-message';

const AcceptedStudents = () => {
  const { t, i18n } = useTranslation(['translation']);
  const [loading, setLoading] = useState(true);
  const [syncData, setSyncData] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(100);
  const [openModal, setOpenModal] = useState(false);
  const [rejectionMessage, setRejectionMessage] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [rows, setRows] = useState(1);
  const [filters, setFilters] = useState({
    national_number: '',
    full_name_ar: '',
    full_name_en: ''
  });
  const [debouncedValue, setDebouncedValue] = useState(filters);

  const locale = i18n.language;

  const handleShowModal = rejectMessage => {
    setRejectionMessage(rejectMessage);
    setOpenModal(true);
  };

  const parseData = data => {
    return data.map(v => {
      return [
        v?.national_number,
        locale === 'ar' ? v?.full_name_ar : v?.full_name_en,
        locale === 'ar'
          ? v?.certificate_type?.name_ar
          : v?.certificate_type?.name_en,
        locale === 'ar' ? v?.original_gov?.name_ar : v?.original_gov?.name_en,
        locale === 'ar' ? v?.residant_gov?.name_ar : v?.residant_gov?.name_en,

        v?.score === 'None' ? '' : v.score,
        locale === 'ar'
          ? v?.application_status === 'مقبول'
            ? v?.application_status
            : [
                <p
                  key={v?.id}
                  className="text-red-500 hover:underline cursor-pointer"
                  onClick={() => handleShowModal(v?.reject_reason)}
                >
                  {v?.application_status}
                </p>
              ]
          : v?.application_status === 'accepte'
            ? v?.application_status
            : [
                <p
                  key={v?.id}
                  className="text-red-500 hover:underline cursor-pointer"
                  onClick={() => handleShowModal(v?.reject_reason)}
                >
                  {v?.application_status}
                </p>
              ],
        locale === 'ar' ? v?.gender?.name_ar : v?.gender?.name_en,
        locale === 'ar' ? v?.religion?.name_ar : v?.religion?.name_en,
        v?.beneficiary,
        locale === 'ar'
          ? v?.high_school_certificate?.name_ar
          : v?.high_school_certificate?.name_en,
        v?.phone_number
      ];
    });
  };

  const handleAcceptedStudents = async () => {
    const response = await getAcceptedStudents(
      (currentPage - 1) * pageSize,
      100,
      filters
    );
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        signOut();
        return;
      }
      if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else if (status === 200) {
        setLoading(false);
        const data = parseData(responseBody.results);
        setRows(data);
        setTotalCount(responseBody.count);
        setPageSize(100);
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };

  useEffect(() => {
    handleAcceptedStudents();
    if (debouncedValue) {
      handleAcceptedStudents();
    }
  }, [currentPage, syncData, debouncedValue]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(filters);
      setCurrentPage(1);
    }, 1000);
    return () => {
      clearTimeout(handler);
    };
  }, [filters]);

  const handleRecoveryStudents = async () => {
    const response = await recoveryStudents();
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status } = response;
      if (status === 401) {
        signOut();
        return;
      }
      if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else if (status === 200) {
        setCurrentPage(1);
        setPageSize(100);
        setSyncData(!syncData);
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  };

  const handleGetConfigurations = async () => {
    setLoading(true);
    const response = await getConfigurations();
    if (response === null) {
      toast.error(t('somethingWentWring'));
      setLoading(false);
    } else {
      const { status } = response;
      if (status === 401) {
        signOut();
        return;
      }
      if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setLoading(false);
      } else if (status === 200) {
        handleRecoveryStudents();
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
      }
    }
  };
  const handleInputChange = e => {
    const value = e.target.value;

    // Check if the input contains Arabic characters
    const isArabic = /[\u0600-\u06FF]/.test(value);

    // Update the filters state dynamically based on the detected language
    setFilters(prev => ({
      ...prev,
      full_name_ar: isArabic ? value : '',
      full_name_en: isArabic ? '' : value
    }));
  };
  return (
    <>
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
      <div className="grid grid-cols-12 p-5 gap-4">
        <RejectMessage
          setOpenModal={setOpenModal}
          openModal={openModal}
          data={rejectionMessage}
        />
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('acceptedStudents')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3">
          <div className="flex flex-row items-center gap-4">
            <input
              type="search"
              placeholder={t('searchByNationalNumber')}
              className="border border-primary-darkGreen rounded-md p-2 w-full"
              onChange={e =>
                setFilters(prev => ({
                  ...prev,
                  national_number: e.target.value
                }))
              }
            />
            <input
              type="search"
              placeholder={t('searchByStudentName')}
              className="border border-primary-darkGreen rounded-md p-2 w-full"
              onChange={handleInputChange}
            />
            <Button btnType="button" onClick={handleGetConfigurations}>
              {t('recovery')}
            </Button>
          </div>

          <Table
            rows={rows}
            columns={[
              t('nationalNumber'),
              t('studentName'),
              t('certificateType'),
              t('originGovernorate'),
              t('residenceGovernorate'),
              t('studentGPA'),
              t('honorableStudentStatus'),
              t('gender'),
              t('religion'),
              t('beneficiaryEntity'),
              t('secondaryBranch'),
              t('phoneNumber')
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
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default AcceptedStudents;
