'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { getManuallyAddedObjectedStudent } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import { signOut } from 'next-auth/react';
import Pagination from '@/app/_components/Pagination';
import ConfirmDeleteObjectedModal from '@/app/_components/objected-students/ConfirmDeleteObjected';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';

const Page = () => {
  const [users, setUsers] = useState([]);
  const { t } = useTranslation(['translation']);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [show, setShow] = useState(false);
  const [selectedStudentToDelete, setSelectedStudentToDelete] = useState('');
  const [isDeleted, setIsDeleted] = useState(false);
  const parseData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push([
        // eslint-disable-next-line react/jsx-key
        [
          // eslint-disable-next-line react/jsx-key
          <div className="flex flex-col justify-end items-center gap-3">
            <Button
              btnType="link"
              icon="/edit.png"
              iconPosition="left"
              variation="default"
              size="icon"
              url={`/objected-student/${v.id}/`}
              key={'edit'}
            />
            <Button
              btnType="button"
              onClick={() => {
                setSelectedStudentToDelete(v.id);
                setShow(!show);
              }}
              icon="/trash.png"
              iconPosition="left"
              variation="dangerous"
              size="icon"
              key={'delete'}
            />
          </div>
        ],
        v?.accepted_student?.national_number || '',
        locale === 'ar'
          ? v?.accepted_student?.full_name_ar || ''
          : v?.accepted_student?.full_name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.original_gov?.name_ar || ''
          : v?.accepted_student?.original_gov?.name_en || '',
        v?.accepted_student?.phone_number || '',
        locale === 'ar'
          ? v?.accepted_student?.residant_gov?.name_ar || ''
          : v?.accepted_student?.residant_gov?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.high_school_certificate?.name_ar || ''
          : v?.accepted_student?.high_school_certificate?.name_en || '',
        v?.accepted_student?.score || '',
        locale === 'ar'
          ? v?.accepted_student?.university?.name_ar || ''
          : v?.accepted_student?.university?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.major?.name_ar || ''
          : v?.accepted_student?.major?.name_en || '',
        v?.accept_type || '',
        v?.choice_one
          ? locale === 'ar'
            ? `${v?.choice_one?.university?.name_ar} / ${v?.choice_one?.name_ar}`
            : `${v?.choice_one?.university?.name_en} / ${v?.choice_one?.name_en}`
          : '',
        v?.choice_two
          ? locale === 'ar'
            ? `${v?.choice_two?.university?.name_ar} / ${v?.choice_two?.name_ar}`
            : `${v?.choice_two?.university?.name_en} / ${v?.choice_two?.name_en}`
          : '',
        v?.choice_three
          ? locale === 'ar'
            ? `${v?.choice_three?.university?.name_ar} / ${v?.choice_three?.name_ar}`
            : `${v?.choice_three?.university?.name_en} / ${v?.choice_three?.name_en}`
          : '',
        v?.choice_four
          ? locale === 'ar'
            ? `${v?.choice_four?.university?.name_ar} / ${v?.choice_four?.name_ar}`
            : `${v?.choice_four?.university?.name_en} / ${v?.choice_four?.name_en}`
          : ''
      ]);
    });
    return parsedData;
  };

  // eslint-disable-next-line require-await
  const fetchUserData = async () => {
    const response = await getManuallyAddedObjectedStudent(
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
        setPageSize(5);
        setUsers(parsedData);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    return { parsedData };
  };

  useEffect(() => {
    fetchUserData();
  }, [currentPage, isDeleted]);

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
              <Button btnType="link" url="/new-objected-student">
                {t('create')}
              </Button>
            </div>
            <Table
              rows={users}
              columns={[
                '',
                t('nationalNumber'),
                t('studentName'),
                t('originGovernorate'),
                t('phoneNumber'),
                t('residenceGovernorate'),
                t('secondaryBranch'),
                t('studentGPA'),
                t('acceptedUniversity'),
                t('acceptedSpecialization'),
                t('AcceptType'),
                t('firstOption'),
                t('secondOption'),
                t('thirdOption'),
                t('fourthOption')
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
        <ConfirmDeleteObjectedModal
          isOpen={show}
          onClose={() => setShow(false)}
          objectedId={selectedStudentToDelete}
          isDeleted={isDeleted}
          setIsDeleted={() => {
            setIsDeleted(!isDeleted);
            setCurrentPage(0);
          }}
        />
      </>
    </>
  );
};

export default Page;
