'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import { useTranslation } from 'react-i18next';
import { getSMS } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import Loading from '@/app/_components/Loading';
import ConfirmDeleteModal from '@/app/_components/notification/ConfirmationDeleteModal';
import Link from 'next/link';

const Page = () => {
  const { t } = useTranslation(['settings']);
  const [loading, setLoading] = useState(false);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [confirmDeleteModal, setConfirmDeleteModal] = useState(false);
  const [deleteNotificationId, setDeleteNotificationId] = useState({});
  const [refreshDelete, setRefreshDelete] = useState(false);
  const [rows, setRows] = useState(1);

  const handleDeleteNotification = template_id => {
    setDeleteNotificationId(template_id);
    setConfirmDeleteModal(true);
  };

  const parseTextWithTokens = text => {
    const regex = /\{\{(.*?)\}\}/g;
    const parts = text.split(regex);
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return (
          <span
            key={index}
            style={{
              backgroundColor: '#ffefba',
              color: '#333',
              padding: '0 4px',
              borderRadius: '4px'
            }}
          >
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  const parseData = data => {
    const parsedData = [];
    data?.map(v => {
      parsedData.push([
        [
          <div className="flex flex-col gap-1 items-center" key={v.id}>
            <Link
              href={`/settings/notification/${v.id}/`}
              className="bg-primary-darkGreen  min-w-20 text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
            >
              {t('edit')}
            </Link>
            <button
              onClick={() => handleDeleteNotification(v.id)}
              className="bg-primary-red  min-w-20 text-white text-center px-4 py-2 rounded hover:bg-red-400"
            >
              {t('delete')}
            </button>
          </div>
        ],
        v?.template_code || '',
        v?.subject || '',
        [
          <span key={`template-${v.id}`} className="inline-block">
            {parseTextWithTokens(v?.template_text || '')}
          </span>
        ],
        v?.is_active ? t('active') : t('notActive'),
        v?.is_default ? t('yes') : t('no')
      ]);
    });
    return parsedData;
  };

  const fetchSmsData = async () => {
    const response = await getSMS();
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
        parsedData = parseData(responseBody);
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
  }, [refreshDelete]);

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
                t('templateStatus'),
                t('templateDefault')
              ]}
            />
          </div>
        </div>
      )}

      {confirmDeleteModal && (
        <ConfirmDeleteModal
          confirmDeleteModal={confirmDeleteModal}
          setConfirmDeleteModal={setConfirmDeleteModal}
          deleteNotificationId={deleteNotificationId}
          setRefreshDelete={setRefreshDelete}
          refreshDelete={refreshDelete}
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
