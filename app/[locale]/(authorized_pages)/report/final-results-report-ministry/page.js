'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { exportStudentResultExecl } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import { signOut } from 'next-auth/react';
import Tab from '@/app/_components/tab/tab';
import LoadingOverlay from '@/app/_components/loading-overlay';
import FinalResultsReportMinistry from '@/app/_components/final-results-report-ministry/FinalResultsReportMinistry';

const Page = () => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setData([
      {
        name: t('regular'),
        certificate_type: 1,
        componant: <FinalResultsReportMinistry key={1} certificate_type={1} />
      },
      {
        name: t('foreign'),
        certificate_type: 3,
        componant: <FinalResultsReportMinistry key={3} certificate_type={3} />
      },
      {
        name: t('repeated'),
        certificate_type: 2,
        componant: <FinalResultsReportMinistry key={2} certificate_type={2} />
      },
      {
        name: t('internal'),
        certificate_type: 4,
        componant: <FinalResultsReportMinistry key={4} certificate_type={4} />
      }
    ]);
  }, []);

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'objected students results.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      resolve();
    });
  };

  const handleExportExcel = async () => {
    const response = await exportStudentResultExecl();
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
      {loading ? (
        <LoadingOverlay />
      ) : (
        <div className="grid grid-cols-12 p-5 gap-4">
          <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
            <span>
              <Image src="/home.png" width={25} height={25} alt="logo" />
            </span>
            <span className="px-2">{t('finalResultsReport')}</span>
          </div>
          <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
            <div className="flex flex-row gap-3 justify-end">
              <button
                className="text-center  bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
                onClick={() => {
                  setLoading(true);
                  handleExportExcel();
                }}
              >
                {t('exportToExcel')}
              </button>
            </div>
            <Tab tabs={data} />
          </div>
        </div>
      )}
    </>
  );
};
export default Page;
