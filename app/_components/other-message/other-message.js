'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { getObjectedStudentsSMS, getSMS, sendSMS } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import { signOut } from 'next-auth/react';
import Pagination from '@/app/_components/Pagination';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';
import CheckField from './check';

const OtherMessage = () => {
  const [students, setStudents] = useState([]);
  const { t } = useTranslation(['translation']);
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [totalCount, setTotalCount] = useState(0);
  const [smsList, setSmsList] = useState();
  const [pageSize, setPageSize] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState();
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

        v?.transfer_result_display,
        [
          <CheckField
            key={v?.id}
            isChecked={v?.is_other_sms}
            id={v?.id}
            setSelectedStudents={setSelectedStudents}
            selectedStudents={selectedStudents}
          />
        ]
      ]);
    });
    setSelectedStudents(selectedStudents);
    return parsedData;
  };

  const fetchSmsList = async () => {
    const response = await getSMS();
    if (response === null) {
      toast.error(t('somethingWentWring'));
      return null;
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut();
      }
      if (status === 200) {
        setSmsList(responseBody);
        return true;
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setLoading(false);
        return null;
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
        return null;
      }
    }
  };

  const fetchStudentsData = async () => {
    const response = await getObjectedStudentsSMS(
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

  const handleSave = async () => {
    const data = {
      all_students: false,
      group_ids: selectedStudents,
      template_code: selectedTemplate
    };

    const response = await sendSMS(data);
    const { status } = response;
    if (status === 401) {
      return signOut();
    }
    if (status === 200) {
      toast.success(t('sendSMS'));
      setLoading(false);
    } else if (status === 403) {
      setLoading(false);
      toast.error(t('youDoNotHavePermission'));
    } else {
      setLoading(false);
      toast.error(t('contactAdmin'));
    }
    return null;
  };

  const selectTemplate = e => {
    setSelectedTemplate(e.target.value);
  };

  useEffect(() => {
    setLoading(true);
    fetchSmsList();
    fetchStudentsData();
  }, [currentPage]);

  return (
    <>
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
      <>
        <div className="grid grid-cols-12 p-5 gap-4">
          <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
            <span>
              <Image src="/home.png" width={25} height={25} alt="logo" />
            </span>
            <span className="px-2">{t('objectors')}</span>
          </div>
          <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
            <div className="flex flex-row gap-3">
              <select
                id="smsTemplate"
                name="smsTemplate"
                className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                defaultValue=""
                onChange={selectTemplate}
              >
                <option value="" disabled>
                  -- {t('chooseDraft')} --
                </option>
                {smsList?.map((item, index) => (
                  <option key={`sms-${index}`} value={item.template_code}>
                    {item.subject}
                  </option>
                ))}
              </select>
            </div>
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
                t('note'),
                ''
              ]}
            />
            <Pagination
              totalCount={totalCount}
              pageSize={pageSize}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
            <Button btnType="link" url="/final-result" variation="dangerous">
              {t('cancel')}
            </Button>
            <Button
              btnType="button"
              onClick={() => {
                setLoading(true);
                handleSave();
              }}
            >
              {t('send')}
            </Button>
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
    </>
  );
};

export default OtherMessage;
