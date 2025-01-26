'use client';

import React, { useEffect, useState } from 'react';
import Table from '@/app/_components/tables/Table';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { getObjectedStudentsToRetrySendMessage, sendSMS } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import { signOut } from 'next-auth/react';
import Pagination from '@/app/_components/Pagination';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';

const StudentsWithNoSms = () => {
  const [students, setStudents] = useState([]);
  const { t } = useTranslation(['translation']);
  const [loading, setLoading] = useState(true);
  const [disable, setDisable] = useState(false);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudents, setSelectedStudents] = useState([]);

  const parseData = data => {
    const parsedData = [];
    data?.map(v => {
      if (v?.is_other_sms) {
        selectedStudents.push(v?.id);
      }
      parsedData.push([
        locale === 'ar'
          ? v?.accepted_student?.original_gov?.name_ar
          : v?.accepted_student?.original_gov?.name_en,
        v?.accepted_student?.national_number,
        locale === 'ar'
          ? v?.accepted_student?.full_name_ar
          : v?.accepted_student?.full_name_en,
        locale === 'ar'
          ? v?.accepted_student?.high_school_certificate?.name_ar
          : v?.accepted_student?.high_school_certificate?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.residant_gov?.name_ar
          : v?.accepted_student?.residant_gov?.name_en,
        v?.accepted_student?.score,
        locale === 'ar' ? v?.new_major?.name_ar : v?.new_major?.name_en,

        v?.transfer_result_display
      ]);
    });
    setSelectedStudents(selectedStudents);
    return parsedData;
  };

  const fetchStudentsData = async () => {
    const response = await getObjectedStudentsToRetrySendMessage(
      (currentPage - 1) * pageSize,
      pageSize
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
        setStudents(parsedData);
      } else if (status === 403) {
        setLoading(false);
        toast.error(t('youDoNotHavePermission'));
      } else {
        setLoading(false);
        toast.error(t('contactAdmin'));
      }
    }
    return { parsedData };
  };

  useEffect(() => {
    setLoading(true);
    fetchStudentsData();
  }, [currentPage]);

  // eslint-disable-next-line consistent-return
  const handleResend = async () => {
    const response = await sendSMS();
    const { status, responseBody } = response;
    if (status === 401) {
      // eslint-disable-next-line consistent-return
      return signOut();
    }
    if (status === 200) {
      toast.success(t('sendSMS'));
      setLoading(false);
    } else if (status === 403) {
      setLoading(false);
      toast.error(t('youDoNotHavePermission'));
    } else if (status === 400) {
      setLoading(false);
      toast.error(responseBody.error);
    } else {
      setLoading(false);
      toast.error(t('contactAdmin'));
    }
  };

  return (
    <>
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
      <>
        <div className="grid grid-cols-12 ">
          <Button
            disabled={students.length === 0 || disable}
            onClick={() => {
              setDisable(true);
              setLoading(true);
              handleResend();
            }}
            className="col-span-2 h-12 p-3 my-4 mx-2 text-center bg-primary-darkGreen text-white rounded-md hover:bg-primary-hoverDarkGreen disabled:bg-secondary-gray"
          >
            {t('resendSms')}
          </Button>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <Table
            rows={students}
            columns={[
              t('originGovernorate'),
              t('nationalNumber'),
              t('studentName'),
              t('certificateType'),
              t('residenceGovernorate'),
              t('studentGPA'),
              t('acceptableOption'),
              t('note')
            ]}
          />
          <Pagination
            totalCount={totalCount}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </>
    </>
  );
};

export default StudentsWithNoSms;
