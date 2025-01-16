'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import AddPrioritiesModal from '@/app/_components/priorities/AddPrioritiesModal';
import { useTranslation } from 'react-i18next';
import { ExportPrioritiesToExcel, GetPriorities } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import EditPrioritiesModal from '@/app/_components/priorities/EditPrioritiesModal';
import ConfirmDeleteModal from '@/app/_components/priorities/ConfirmationDeleteModal';
import Pagination from '@/app/_components/Pagination';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';

const Page = () => {
  const { t } = useTranslation(['translation']);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [update, setUpdate] = useState(false);
  const [editPriorities, setEditPriorities] = useState({});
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

  const refineData = data => {
    const groupedData = data.reduce((acc, item) => {
      const govId = item.governorate_id;

      if (!acc[govId]) {
        acc[govId] = {
          governorate: {
            name: locale === 'ar' ? item.name_ar : item.name_en,
            id: govId
          },
          universities: []
        };
      }

      item.orders.forEach(order => {
        acc[govId].universities.push({
          name:
            locale === 'ar'
              ? order.university_name_ar
              : order.university_name_en,
          id: order.university_id,
          order: order.order
        });
      });

      return acc;
    }, {});

    return groupedData;
  };

  const handleEditPriorities = (
    governorate_id,
    governorate_name,
    universities,
    order
  ) => {
    setEditPriorities({
      governorate_id,
      universities,
      governorate_name,
      order
    });

    setOpenEditModal(true);
  };

  const handleDeletePriorities = governorate_id => {
    setDeletePriorityId(governorate_id);
    setConfirmDeleteModal(true);
  };

  const parsePrioritiesData = data => {
    setUsedGovernorates(data.map(v => v.governorate_id));
    const refinedData = refineData(data);
    const parsedData = Object.values(refinedData).map((group, i) => ({
      governorate: group.governorate.name,
      universities: group.universities.reduce((acc, u, i) => {
        acc[i] = u.name;
        return acc;
      }, {}),
      order: group.universities.reduce((acc, u, i) => {
        acc[i] = u.order;
        return acc;
      }, {}),
      action: [
        <div className="flex flex-col gap-1 items-center" key={i}>
          <Button
            btnType="button"
            icon="/edit.png"
            iconPosition="left"
            variation="default"
            size="icon"
            onClick={() =>
              handleEditPriorities(
                group.governorate.id,
                group.governorate.name,
                group.universities,
                group.universities.map(order => order.order)
              )
            }
          />
          <Button
            btnType="button"
            icon="/trash.png"
            iconPosition="left"
            variation="dangerous"
            size="icon"
            onClick={() => handleDeletePriorities(group.governorate.id)}
          />
        </div>
      ]
    }));
    setRows(parsedData);
    return parsedData;
  };

  const fetchPrioritiesData = async () => {
    setLoading(true);
    const response = await GetPriorities(
      (currentPage - 1) * pageSize,
      pageSize
    );
    let parsedData = [];
    if (response === null) {
      toast.error(t('failedToFetchPriorities'));
      setLoading(false);
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        parsedData = parsePrioritiesData(responseBody.results);
        setPageSize(5);
        setTotalCount(responseBody.count);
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

  useEffect(() => {
    fetchPrioritiesData();
  }, [update, currentPage, refreshDelete]);

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Priorities.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      resolve();
    });
  };
  const handleExportExcel = async () => {
    const response = await ExportPrioritiesToExcel(locale);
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
          <span className="px-2">{t('prioritiesPageTitle')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <div className="flex flex-row gap-3">
            <Button
              btnType="button"
              variation="default"
              size="default"
              onClick={() => setOpenAddModal(true)}
              className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen h-[42px]"
            >
              {t('create')}
            </Button>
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
            columns={[t('governorate'), t('university'), t('priority'), '']}
          />
          <Pagination
            totalCount={totalCount}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {openAddModal && (
        <AddPrioritiesModal
          setOpenAddModal={setOpenAddModal}
          openAddModal={openAddModal}
          update={update}
          setUpdate={setUpdate}
          usedGovernorates={usedGovernorates}
        />
      )}

      {openEditModal && (
        <EditPrioritiesModal
          setOpenEditModal={setOpenEditModal}
          openEditModal={openEditModal}
          update={update}
          setUpdate={setUpdate}
          editPriorities={editPriorities}
        />
      )}
      {confirmDeleteModal && (
        <ConfirmDeleteModal
          confirmDeleteModal={confirmDeleteModal}
          setConfirmDeleteModal={setConfirmDeleteModal}
          deletePriorityId={deletePriorityId}
          setRefreshDelete={setRefreshDelete}
          refreshDelete={refreshDelete}
          setCurrentPage={setCurrentPage}
        />
      )}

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
