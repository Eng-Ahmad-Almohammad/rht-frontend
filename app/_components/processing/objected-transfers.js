import { exportExecl, getObjectedStudentsType } from '@/lib/actions';
import { useEffect, useState } from 'react';
import Table from '@/app/_components/tables/Table';
import Pagination from '@/app/_components/Pagination';
import Button from '@/app/_components/button';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';

const ObjectedTransfers = ({ certificate_type }) => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState();
  const [parsedData, setParsedData] = useState();

  const parseData = async (data, locale) => {
    const parsedData = [];
    await data.map(v => {
      parsedData.push([
        v.accepted_student.national_number || '',
        locale === 'ar'
          ? v?.accepted_student?.full_name_ar || ''
          : v?.accepted_student?.full_name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.gender?.name_ar || ''
          : v?.accepted_student?.gender?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.religion?.name_ar || ''
          : v?.accepted_student?.religion?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.certificate_type?.name_ar || ''
          : v?.accepted_student?.certificate_type?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.original_gov?.name_ar || ''
          : v?.accepted_student?.original_gov?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.residant_gov?.name_ar || ''
          : v?.accepted_student?.residant_gov?.name_en || '',
        v?.accepted_student?.score || '',
        locale === 'ar'
          ? v?.accepted_student?.high_school_certificate?.name_ar || ''
          : v?.accepted_student?.high_school_certificate?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.university?.name_ar || ''
          : v?.accepted_student?.university?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.major?.name_ar || ''
          : v?.accepted_student?.major?.name_en || '',
        locale === 'ar'
          ? v?.choice_one?.name_ar || ''
          : v?.choice_one?.name_en || '',
        locale === 'ar'
          ? v?.choice_two?.name_ar || ''
          : v?.choice_two?.name_en || '',
        locale === 'ar'
          ? v?.choice_three?.name_ar || ''
          : v?.choice_three?.name_en || '',
        locale === 'ar'
          ? v?.choice_four?.name_ar || ''
          : v?.choice_four?.name_en || ''
      ]);
    });
    return parsedData;
  };

  const getObjectedStudents = async certificate_type => {
    const data = await getObjectedStudentsType(certificate_type);
    setData(data);
    if (data) {
      const parsedData = await parseData(data.responseBody.results, locale);
      setParsedData(parsedData);
    }
  };

  const handleExportExcel = async () => {
    const response = await exportExecl();
    if (response.status === 401) {
      signOut();
      return;
    } else if (response.status === 200) {
      const url = window.URL.createObjectURL(response.blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'objected students.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } else {
      toast.error(t('contactAdmin'));
    }
  };

  useEffect(() => {
    getObjectedStudents(certificate_type);
  }, [certificate_type]);

  if (!parsedData) {
    return <LoadingOverlay />;
  }

  return (
    <>
      {parsedData ? (
        <>
          <Button>{t('startTransfers')}</Button>
          <Button onClick={handleExportExcel}>{t('exportToExcel')}</Button>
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
            <Pagination
              totalCount={data.responseBody.count}
              pageSize={parsedData.length}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </>
      ) : (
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
      )}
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
    </>
  );
};

export default ObjectedTransfers;
