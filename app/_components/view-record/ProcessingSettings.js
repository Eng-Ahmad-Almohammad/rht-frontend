'use client';

import Tab from '@/app/_components/tab/tab';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { syncProcessTransfers } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { signOut } from 'next-auth/react';
import ProcessSettingTable from './process-setting-table';

const ProcessingSettings = () => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [syncData, setSyncData] = useState(false);

  useEffect(() => {
    setData([
      {
        name: t('regular'),
        certificate_type: 1,
        componant: <ProcessSettingTable key={1} certificate_type={1} />
      },
      {
        name: t('foreign'),
        certificate_type: 3,
        componant: <ProcessSettingTable key={3} certificate_type={3} />
      },
      {
        name: t('repeated'),
        certificate_type: 2,
        componant: <ProcessSettingTable key={2} certificate_type={2} />
      },
      {
        name: t('internal'),
        certificate_type: 4,
        componant: <ProcessSettingTable key={4} certificate_type={4} />
      }
    ]);
  }, [syncData]);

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
    <div className="grid grid-cols-12 p-5 gap-4 mt-6">
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}

      <div className="bg-white col-start-1 col-span-12 rounded-md  ">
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

export default ProcessingSettings;
