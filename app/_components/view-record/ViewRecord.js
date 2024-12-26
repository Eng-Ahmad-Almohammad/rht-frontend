'use client';

import Tab from '@/app/_components/tab/tab';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '@/app/_components/button';
import { exportExecl, syncProcessTransfers } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { signOut } from 'next-auth/react';
import ObjectedTransfers from './objected-transfers';

const ProcessingTransfers = () => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [syncData, setSyncData] = useState(false);

  useEffect(() => {
    setData([
      {
        name: t('usersTransfers'),
        certificate_type: 1,
        componant: <ObjectedTransfers key={1} certificate_type={1} />
      },
      {
        name: t('transferSettings'),
        certificate_type: 3,
        componant: <ObjectedTransfers key={3} certificate_type={3} />
      },
      {
        name: t('objectors'),
        certificate_type: 2,
        componant: <ObjectedTransfers key={2} certificate_type={2} />
      },
      {
        name: t('certificateLists'),
        certificate_type: 4,
        componant: <ObjectedTransfers key={4} certificate_type={4} />
      },
      {
        name: t('results'),
        certificate_type: 5,
        componant: <ObjectedTransfers key={4} certificate_type={4} />
      }
    ]);
  }, [syncData]);

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'objected students.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      resolve();
    });
  };

  const handleExportExcel = async () => {
    const response = await exportExecl();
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

  // eslint-disable-next-line no-unused-vars
  const handleSyncProcessTransfer = async () => {
    setLoading(true);
    const status = await syncProcessTransfers();
    if (status === 401) {
      signOut();
      return;
    } else if (status === 404) {
      toast.error(t('retrieveAcceptedStudents'));
    } else if (status === 403) {
      toast.error(t('youDoNotHavePermission'));
    } else if (status === 200) {
      setSyncData(true);
    } else {
      toast.error(t('contactAdmin'));
    }
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl py-6">
        <span>
          <Image src="/home.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('processingTransfers')}</span>
      </div>
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        <Button
          onClick={() => {
            setLoading(true);
            handleExportExcel();
          }}
        >
          {t('exportToExcel')}
        </Button>

        <Tab tabs={data} />
      </div>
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
    </div>
  );
};

export default ProcessingTransfers;
