/* eslint-disable no-unused-vars */
'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import AddPrioritiesModal from '@/app/_components/priorities/AddPrioritiesModal';
import { useTranslation } from 'react-i18next';
import { getSms } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import Loading from '@/app/_components/Loading';
import EditPrioritiesModal from '@/app/_components/priorities/EditPrioritiesModal';
import ConfirmDeleteModal from '@/app/_components/priorities/ConfirmationDeleteModal';
import Pagination from '@/app/_components/Pagination';
import Link from 'next/link';

const Page = () => {
  const { t } = useTranslation(['settings']);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [update, setUpdate] = useState(false);
  const [editPriorities, setEditPriorities] = useState({});
  const validations = 'translation';
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [confirmDeleteModal, setConfirmDeleteModal] = useState(false);
  const [deletePriorityId, setDeletePriorityId] = useState({});
  const [refreshDelete, setRefreshDelete] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [usedGovernorates, setUsedGovernorates] = useState([]);
  const [rows, setRows] = useState(1);

  const parseData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push([
        [
          <div
            key={v.id}
            className="flex flex-col justify-end items-center gap-3"
          >
            <Link
              className="bg-primary-darkGreen text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
              href={`/wrong-choice/${v.id}/`}
              key={'edit'}
            >
              {t('edit')}
            </Link>
          </div>
        ],
        v?.accepted_student?.national_number || '',
        locale === 'ar'
          ? v?.accepted_student?.full_name_ar || ''
          : v?.accepted_student?.full_name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.certificate_type?.name_ar || ''
          : v?.accepted_student?.certificate_type?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.original_gov?.name_ar || ''
          : v?.accepted_student?.original_gov?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.residant_gov?.name_ar || ''
          : v?.accepted_student?.residant_gov?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.major?.name_ar || ''
          : v?.accepted_student?.major?.name_en || '',
        v?.accepted_student?.score || '',
        locale === 'ar'
          ? v?.accepted_student?.gender?.name_ar || ''
          : v?.accepted_student?.gender?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.religion?.name_ar || ''
          : v?.accepted_student?.religion?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.high_school_certificate?.name_ar || ''
          : v?.accepted_student?.high_school_certificate?.name_en || '',
        locale === 'ar'
          ? `${v?.choice_one?.university?.name_ar ? `${v?.choice_one?.university?.name_ar} / ${v?.choice_one?.name_ar}` : ''}`
          : `${v?.choice_one?.university?.name_en ? `${v?.choice_one?.university?.name_en} / ${v?.choice_one?.name_en}` : ''}`,
        locale === 'ar'
          ? `${v?.choice_two?.university?.name_ar ? `${v?.choice_two?.university?.name_ar} / ${v?.choice_two?.name_ar}` : ''}`
          : `${v?.choice_two?.university?.name_en ? `${v?.choice_two?.university?.name_en} / ${v?.choice_two?.name_en}` : ''}`,
        locale === 'ar'
          ? `${v?.choice_three?.university?.name_ar ? `${v?.choice_three?.university?.name_ar} / ${v?.choice_three?.name_ar}` : ''}`
          : `${v?.choice_three?.university?.name_en ? `${v?.choice_three?.university?.name_en} / ${v?.choice_three?.name_en}` : ''}`,
        locale === 'ar'
          ? `${v?.choice_four?.university?.name_ar ? `${v?.choice_four?.university?.name_ar} / ${v?.choice_four?.name_ar}` : ''}`
          : `${v?.choice_four?.university?.name_en ? `${v?.choice_four?.university?.name_en} / ${v?.choice_four?.name_en}` : ''}`,

        locale === 'ar'
          ? `${v?.new_major?.name_ar ? `${v?.new_major?.university?.name_ar} / ${v?.new_major?.name_ar}` : ''}`
          : `${v?.new_major?.university?.name_en ? `${v?.new_major?.university?.name_en} / ${v?.new_major?.name_en}` : ''}`
      ]);
    });
    return parsedData;
  };

  const fetchSmsData = async () => {
    const response = await getSms();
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
        setPageSize(parsedData.length);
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
    fetchSmsData();
  }, []);

  return (
    <>
      {/* {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <Loading w={'160px'} h={'160px'} />
        </div>
      ) : ( */}
      <div className="grid grid-cols-12 p-5 gap-4">
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('notifications')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <div className="flex flex-row gap-3">
            <Link
              href="/settings/new-notification"
              className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
            >
              {t('create')}
            </Link>
          </div>
          <Table
            rows={rows}
            columns={[
              '',
              t('templateCode'),
              t('templateSubject'),
              t('templateText'),
              t('templateStatus')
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
      {/* )} */}

      {/* {openAddModal && (
        <AddPrioritiesModal
          setOpenAddModal={setOpenAddModal}
          openAddModal={openAddModal}
          update={update}
          setUpdate={setUpdate}
          usedGovernorates={usedGovernorates}
        />
      )} */}

      {/* {openEditModal && (
        <EditPrioritiesModal
          setOpenEditModal={setOpenEditModal}
          openEditModal={openEditModal}
          update={update}
          setUpdate={setUpdate}
          editPriorities={editPriorities}
        />
      )} */}
      {/* {confirmDeleteModal && (
        <ConfirmDeleteModal
          confirmDeleteModal={confirmDeleteModal}
          setConfirmDeleteModal={setConfirmDeleteModal}
          deletePriorityId={deletePriorityId}
          setRefreshDelete={setRefreshDelete}
          refreshDelete={refreshDelete}
        />
      )} */}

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
