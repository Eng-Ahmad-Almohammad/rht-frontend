'use client';

import Tab from '@/app/_components/tab/tab';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getIsAcceptTransferAllowed, GetSystemStatus } from '@/lib/actions';
import { toast } from 'react-toastify';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { signOut } from 'next-auth/react';
import AcceptTransfers from '@/app/_components/final-result/AcceptTransfers';

const FinalList = () => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();
  const [loading, setLoading] = useState(true);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const getData = async () => {
      const responses = await Promise.all([
        getIsAcceptTransferAllowed(),
        GetSystemStatus(currentYear)
      ]);

      responses.forEach((response, index) => {
        if (response === null) {
          toast.error(t('somethingWentWring'));
          setLoading(false);
        } else {
          const { status } = response;
          if (status === 401) {
            signOut();
            return;
          }
          if (status === 403) {
            toast.error(t('youDoNotHavePermission'));
            setLoading(false);
          } else if (status === 200) {
            if (index === 0) {
              // First API response
            } else if (index === 1) {
              // Second API response
            }
            setLoading(false);
          } else {
            toast.error(t('contactAdmin'));
            setLoading(false);
          }
        }
      });

      setData([
        {
          name: t('regular'),
          certificate_type: 1,
          componant: <AcceptTransfers key={1} certificate_type={1} />
        },
        {
          name: t('foreign'),
          certificate_type: 3,
          componant: <AcceptTransfers key={3} certificate_type={3} />
        },
        {
          name: t('repeated'),
          certificate_type: 2,
          componant: <AcceptTransfers key={2} certificate_type={2} />
        },
        {
          name: t('internal'),
          certificate_type: 4,
          componant: <AcceptTransfers key={4} certificate_type={4} />
        }
      ]);
    };
    getData();
  }, []);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      {loading && <LoadingOverlay width={50} height={25} />}
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        <Tab tabs={data} />
      </div>
    </div>
  );
};

export default FinalList;
