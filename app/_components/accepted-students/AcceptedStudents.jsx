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
import Loading from '@/app/_components/Loading';
import Pagination from '@/app/_components/Pagination';
import LoadingProcess from '@/app/_components/LoadingProcess';

const AcceptedStudents = () => {
  const { t, i18n } = useTranslation(['translation']);
  const [loading, setLoading] = useState(true);
  const [syncData, setSyncData] = useState(false);
  const [configLoading, setConfigLoading] = useState(false);
  const [getConfig, setGetConfig] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [rows, setRows] = useState(1);

  const parseData = data => {
    return data.map(v => {
      return [
        v?.national_number,
        i18n.language === 'ar' ? v?.full_name_ar : v?.full_name_en,
        i18n.language === 'ar'
          ? v?.certificate_type?.name_ar
          : v?.certificate_type?.name_en,
        i18n.language === 'ar'
          ? v?.original_gov?.name_ar
          : v?.original_gov?.name_en,
        i18n.language === 'ar'
          ? v?.residant_gov?.name_ar
          : v?.residant_gov?.name_en,

        v?.score === 'None' ? '' : v.score,
        i18n.language === 'ar'
          ? v?.university?.name_ar
          : v?.university?.name_en,
        i18n.language === 'ar' ? v?.major?.name_ar : v?.major?.name_en,
        i18n.language === 'ar' ? v?.gender?.name_ar : v?.gender?.name_en,
        i18n.language === 'ar' ? v?.religion?.name_ar : v?.religion?.name_en,
        v?.beneficiary,
        i18n.language === 'ar'
          ? v?.high_school_certificate?.name_ar
          : v?.high_school_certificate?.name_en,
        v?.phone_number
      ];
    });
  };

  const handleAcceptedStudents = async () => {
    const response = await getAcceptedStudents(
      (currentPage - 1) * pageSize,
      pageSize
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
        setPageSize(data.length);
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };

  useEffect(() => {
    handleAcceptedStudents();
  }, [currentPage, syncData]);

  const handleRecoveryStudents = async () => {
    setLoading(true);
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
    setConfigLoading(true);
    const response = await getConfigurations();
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
        setGetConfig(false);
        toast.success(t('getConfigSuccess'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setConfigLoading(false);
  };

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
            <span className="px-2">{t('acceptedStudents')}</span>
          </div>
          <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
            <div className="flex flex-row gap-3 mb-4">
              <button
                disabled={configLoading}
                onClick={handleGetConfigurations}
                className={`text-center flex justify-center items-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen ${configLoading ? 'cursor-not-allowed' : ''}`}
              >
                {configLoading ? (
                  <LoadingProcess width={100} height={25} />
                ) : (
                  t('getConfigurations')
                )}
              </button>
              <button
                disabled={getConfig}
                onClick={handleRecoveryStudents}
                className={`text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen ${getConfig ? 'cursor-not-allowed' : ''}`}
              >
                {t('recovery')}
              </button>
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
                t('acceptedUniversity'),
                t('acceptedSpecialization'),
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
      )}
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
