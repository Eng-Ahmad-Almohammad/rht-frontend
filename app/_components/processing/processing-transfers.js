'use client';

import Tab from '@/app/_components/tab/tab';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '@/app/_components/button';
import Table from '@/app/_components/tables/Table';
import { getObjectedStudentsType, syncProcessTransfers } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { signOut } from 'next-auth/react';

const ProcessingTransfers = () => {
  const { t, i18n } = useTranslation(['translation']);
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [syncData, setSyncData] = useState(false);

  const locale = i18n.language;

  const parseData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push([
        v.accepted_student.national_number,
        locale === 'ar'
          ? v?.accepted_student?.full_name_ar
          : v?.accepted_student?.full_name_en,
        locale === 'ar'
          ? v?.accepted_student?.gender?.name_ar
          : v?.accepted_student?.gender?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.religion?.name_ar
          : v?.accepted_student?.religion?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.certificate_type?.name_ar
          : v?.accepted_student?.certificate_type?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.original_gov?.name_ar
          : v?.accepted_student?.original_gov?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.residant_gov?.name_ar
          : v?.accepted_student?.residant_gov?.name_en,
        v?.accepted_student?.score,
        locale === 'ar'
          ? v?.accepted_student?.high_school_certificate?.name_ar
          : v?.accepted_student?.high_school_certificate?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.university?.name_ar
          : v?.accepted_student?.university?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.major?.name_ar
          : v?.accepted_student?.major?.name_en,
        locale === 'ar' ? v?.choice_one?.name_ar : v?.choice_one?.name_en,
        locale === 'ar' ? v?.choice_two?.name_ar : v?.choice_two?.name_en,
        locale === 'ar' ? v?.choice_three?.name_ar : v?.choice_three?.name_en,
        locale === 'ar' ? v?.choice_four?.name_ar : v?.choice_four?.name_en
      ]);
    });
    return parsedData;
  };

  const getObjectedStudents = async certificate_type => {
    const data = await getObjectedStudentsType(certificate_type);
    if (data) {
      const parsedData = parseData(data.responseBody.results);
      return (
        <>
          <Button>{t('startTransfers')}</Button>
          <Button>{t('exportToExcel')}</Button>
          <Button>{t('exportToPDF')}</Button>
          <div className="text-sm">
            <Table
              rows={parsedData}
              columns={[
                t('nationalNumber'),
                t('studentName'),
                t('gender'),
                t('religion'),
                t('certificateType'),
                t('originGovernorate'),
                t('residenceGovernorate'),
                t('studentGPA'),
                t('secondaryBranch'),
                t('acceptedUniversity'),
                t('acceptedSpecialization'),
                t('firstOption'),
                t('secondOption'),
                t('thirdOption'),
                t('forthOption')
              ]}
            />
          </div>
        </>
      );
    } else {
      return (
        <>
          <Button disabled>{t('startTransfers')}</Button>
          <Button disabled>{t('exportToExcel')}</Button>
          <Button disabled>{t('exportToPDF')}</Button>
          <div className="text-sm">
            <Table
              rows={{}}
              columns={[
                t('nationalNumber'),
                t('studentName'),
                t('gender'),
                t('religion'),
                t('certificateType'),
                t('originGovernorate'),
                t('residenceGovernorate'),
                t('studentGPA'),
                t('secondaryBranch'),
                t('acceptedUniversity'),
                t('acceptedSpecialization'),
                t('firstOption'),
                t('secondOption'),
                t('thirdOption'),
                t('forthOption')
              ]}
            />
          </div>
        </>
      );
    }
  };

  useEffect(() => {
    setData([
      {
        name: t('regular'),
        certificate_type: 1,
        componant: getObjectedStudents(1)
      },
      {
        name: t('foreign'),
        certificate_type: 3,
        componant: getObjectedStudents(3)
      },
      {
        name: t('teachingAssistants'),
        certificate_type: 2,
        componant: getObjectedStudents(2)
      },
      {
        name: t('external'),
        certificate_type: 4,
        componant: getObjectedStudents(4)
      }
    ]);
  }, [syncData]);

  const handleSyncProcessTransfer = async () => {
    setLoading(true);
    const status = await syncProcessTransfers();
    if (status === 401) {
      signOut();
      return;
    }
    if (status === 404) {
      toast.error(t('retrieveAcceptedStudents'));
    }
    if (status === 403) {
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
      {loading && <LoadingOverlay width={50} height={25} />}
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl py-6">
        <span>
          <Image src="/home.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('processingTransfers')}</span>
      </div>
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        <Button onClick={handleSyncProcessTransfer}>
          {t('retrieveTheListOfObjectors')}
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
