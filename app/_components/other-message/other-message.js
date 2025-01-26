'use client';

import React, { useEffect, useState } from 'react';
import Table from '@/app/_components/tables/Table';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import {
  getObjectedStudentsSMS,
  getSMS,
  sendSMSPerTemplate
} from '@/lib/actions';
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
  const [refresh, setRefresh] = useState(false);
  const [filters, setFilters] = useState({
    national_number: ''
  });
  const [debouncedValue, setDebouncedValue] = useState(filters);

  const parseData = data => {
    const parsedData = [];
    const studentToSelect = [];
    data?.map(v => {
      if (v?.is_other_sms) {
        studentToSelect.push(v?.id);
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
        v?.is_other_sms_sent ? t('yes') : t('no'),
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

    setSelectedStudents(studentToSelect);
    return parsedData;
  };

  const fetchSmsList = async () => {
    const response = await getSMS(true);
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
      group_ids: selectedStudents,
      template_code: selectedTemplate
    };
    const response = await sendSMSPerTemplate(data);
    if (response === null) {
      toast.error(t('somethingWentWring'));
      setLoading(false);
    } else {
      const { status } = response;
      if (status === 401) {
        return signOut();
      }
      if (status === 200) {
        setRefresh(!refresh);
        toast.success(t('sendSMS'));
        setTimeout(() => {
          window.location.reload();
        }, 2000);
        setLoading(false);
      } else if (status === 403) {
        setLoading(false);
        toast.error(t('youDoNotHavePermission'));
      } else {
        setLoading(false);
        toast.error(t('contactAdmin'));
      }
    }
    return null;
  };

  const selectTemplate = e => {
    setSelectedTemplate(e.target.value);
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
    setLoading(true);
    fetchSmsList();
    fetchStudentsData();
    if (debouncedValue) {
      fetchStudentsData();
    }
  }, [currentPage, debouncedValue, refresh]);

  return (
    <>
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
      <>
        <div className="grid grid-cols-12 p-5 gap-4">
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
              <input
                type="search"
                placeholder={t('searchByNationalNumber')}
                className="border border-primary-darkGreen rounded-md p-2 w-full h-[45px]"
                onChange={e => setFilters({ national_number: e.target.value })}
              />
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
                t('alreadySent'),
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
              disabled={!selectedTemplate || selectedStudents.length === 0}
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
      </>
    </>
  );
};

export default OtherMessage;
