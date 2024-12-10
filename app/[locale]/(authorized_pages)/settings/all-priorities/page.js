'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/Table';
import AddPrioritiesModal from '@/app/_components/AddPrioritiesModal';
import { useTranslation } from 'react-i18next';
import { GetPriorities } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import Loading from '@/app/_components/Loading';
import EditPrioritiesModal from '@/app/_components/EditPrioritiesModal';

const Page = () => {
  const { t } = useTranslation(['settings']);
  const [open, setOpen] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [update, setUpdate] = useState(false);
  const [editPriorities, setEditPriorities] = useState({});
  const validations = 'translation';
  const { i18n } = useTranslation();
  const locale = i18n.language;

  const refineData = data => {
    const groupedData = data.reduce((acc, item) => {
      const { governorate, university, order } = item;
      const govId = item.governorate.id;
      if (!acc[govId]) {
        acc[govId] = {
          governorate: {
            name: locale === 'ar' ? governorate.name_ar : governorate.name_en,
            id: govId
          },
          universities: []
        };
      }

      acc[govId].universities.push({
        name: locale === 'ar' ? university.name_ar : university.name_en,
        id: university.id,
        order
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

  const parsePrioritiesData = data => {
    const refinedData = refineData(data);
    const parsedData = Object.values(refinedData).map((group, i) => ({
      governorate: group.governorate.name,
      universities: group.universities.map(u => u.name).join('\n'),
      order: group.universities[0]?.order,
      action: [
        <button
          key={i}
          onClick={() =>
            handleEditPriorities(
              group.governorate.id,
              group.governorate.name,
              group.universities,
              group.order
            )
          }
          className="bg-primary-darkGreen text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
        >
          {t('edit')}
        </button>
      ]
    }));

    setUsers(parsedData);
    return parsedData;
  };

  const fetchPrioritiesData = async () => {
    setLoading(true);
    const response = await GetPriorities();
    let parsedData = [];
    if (response === null) {
      toast.error(t(`${validations}:failedToFetchPriorities`));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        parsedData = parsePrioritiesData(responseBody);
        setUsers(parsedData);
      } else if (status === 403) {
        toast.error(t(`${validations}:youDoNotHavePermission`));
      } else {
        toast.error(t(`${validations}:contactAdmin`));
      }
    }
    setLoading(false);
    return { parsedData };
  };

  useEffect(() => {
    fetchPrioritiesData();
  }, [update]);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
        <span>
          <Image src="/home.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('prioritiesPageTitle')}</span>
      </div>
      {loading ? (
        <Loading />
      ) : (
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <div className="flex flex-row gap-3">
            <button
              onClick={() => setOpen(!open)}
              className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
            >
              {t('create')}
            </button>
          </div>
          <Table
            rows={users}
            columns={[t('governorate'), t('university'), t('priority'), '']}
          />
          <div className="flex justify-end mt-4">
            <nav className="flex items-center space-x-1">
              <button className="px-3 py-1 bg-gray-200 rounded-md">1</button>
              <button className="px-3 py-1 bg-gray-100">2</button>
              <button className="px-3 py-1 bg-gray-100">3</button>
              <button className="px-3 py-1 bg-gray-100">4</button>
              <button className="px-3 py-1 bg-gray-100">5</button>
            </nav>
          </div>
        </div>
      )}
      {open && (
        <AddPrioritiesModal
          setOpen={setOpen}
          open={open}
          update={update}
          setUpdate={setUpdate}
        />
      )}
      {openEditModal && (
        <EditPrioritiesModal
          setOpen={setOpenEditModal}
          open={openEditModal}
          update={update}
          setUpdate={setUpdate}
          editPriorities={editPriorities}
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
    </div>
  );
};

export default Page;
