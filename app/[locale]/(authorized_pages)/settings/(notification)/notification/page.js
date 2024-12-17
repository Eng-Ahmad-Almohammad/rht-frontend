/* eslint-disable no-unused-vars */
'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import AddPrioritiesModal from '@/app/_components/priorities/AddPrioritiesModal';
import { useTranslation } from 'react-i18next';
import { GetPriorities } from '@/lib/actions';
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
  // const [rows, setRows] = useState(1);

  // const refineData = data => {
  //   const groupedData = data.reduce((acc, item) => {
  //     const govId = item.governorate_id;

  //     if (!acc[govId]) {
  //       acc[govId] = {
  //         governorate: {
  //           name: locale === 'ar' ? item.name_ar : item.name_en,
  //           id: govId
  //         },
  //         universities: []
  //       };
  //     }

  //     item.orders.forEach(order => {
  //       acc[govId].universities.push({
  //         name:
  //           locale === 'ar'
  //             ? order.university_name_ar
  //             : order.university_name_en,
  //         id: order.university_id,
  //         order: order.order
  //       });
  //     });

  //     return acc;
  //   }, {});

  //   return groupedData;
  // };

  // const handleEditPriorities = (
  //   governorate_id,
  //   governorate_name,
  //   universities,
  //   order
  // ) => {
  //   setEditPriorities({
  //     governorate_id,
  //     universities,
  //     governorate_name,
  //     order
  //   });

  //   setOpenEditModal(true);
  // };

  // const handleDeletePriorities = governorate_id => {
  //   setDeletePriorityId(governorate_id);
  //   setConfirmDeleteModal(true);
  // };

  // const parsePrioritiesData = data => {
  //   setUsedGovernorates(data.map(v => v.governorate_id));
  //   const refinedData = refineData(data);
  //   const parsedData = Object.values(refinedData).map((group, i) => ({
  //     governorate: group.governorate.name,
  //     universities: group.universities.reduce((acc, u, i) => {
  //       acc[i] = u.name;
  //       return acc;
  //     }, {}),
  //     order: group.universities.reduce((acc, u, i) => {
  //       acc[i] = u.order;
  //       return acc;
  //     }, {}),
  //     action: [
  //       <div className="flex flex-col gap-1 items-center" key={i}>
  //         <button
  //           key={i}
  //           onClick={() =>
  //             handleEditPriorities(
  //               group.governorate.id,
  //               group.governorate.name,
  //               group.universities,
  //               group.universities.map(order => order.order)
  //             )
  //           }
  //           className="bg-primary-darkGreen  min-w-20 text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
  //         >
  //           {t('edit')}
  //         </button>
  //         <button
  //           key={i}
  //           onClick={() => handleDeletePriorities(group.governorate.id)}
  //           className="bg-primary-red  min-w-20 text-white text-center px-4 py-2 rounded hover:bg-red-500  "
  //         >
  //           {t('delete')}
  //         </button>
  //       </div>
  //     ]
  //   }));
  //   setRows(parsedData);
  //   return parsedData;
  // };

  // const fetchPrioritiesData = async () => {
  //   setLoading(true);
  //   const response = await GetPriorities(
  //     (currentPage - 1) * pageSize,
  //     pageSize
  //   );
  //   let parsedData = [];
  //   if (response === null) {
  //     toast.error(t(`${validations}:failedToFetchPriorities`));
  //   } else {
  //     const { status, responseBody } = response;
  //     if (status === 401) {
  //       return signOut({ callbackUrl: '/login' });
  //     }
  //     if (status === 200) {
  //       parsedData = parsePrioritiesData(responseBody.results);
  //       setPageSize(5);
  //       setTotalCount(responseBody.count);
  //     } else if (status === 403) {
  //       toast.error(t(`${validations}:youDoNotHavePermission`));
  //     } else {
  //       toast.error(t(`${validations}:contactAdmin`));
  //     }
  //   }
  //   setLoading(false);
  //   return { parsedData };
  // };

  // useEffect(() => {
  //   fetchPrioritiesData();
  // }, [update, currentPage, refreshDelete]);
  const rows = [
    {
      action: '',
      code: 1,
      notification: 'notification',
      text: 'notification',
      status: 'on'
    }
  ];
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
