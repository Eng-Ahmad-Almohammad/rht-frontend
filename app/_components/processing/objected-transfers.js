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
  const [dataCount, setDataCount] = useState();
  const [parsedData, setParsedData] = useState();
  const [pageSize, setPageSize] = useState(100);
  const [loading, setLoading] = useState(false);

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
    const responseData = await getObjectedStudentsType(
      certificate_type,
      (currentPage - 1) * pageSize,
      pageSize
    );
    setDataCount(responseData.responseBody.count);
    if (responseData) {
      const parsedData = await parseData(
        responseData.responseBody.results,
        locale
      );
      setParsedData(parsedData);
      setPageSize(responseData.responseBody.results.length);
      setLoading(false);
    } else {
      setLoading(false);
    }
  };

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

  useEffect(() => {
    setLoading(true);
    getObjectedStudents(certificate_type);
  }, [certificate_type, currentPage]);

  if (!parsedData) {
    return <LoadingOverlay />;
  }

  return (
    <>
      {loading && <LoadingOverlay width={50} height={25} />}
      {parsedData ? (
        <>
          <Button>{t('startTransfers')}</Button>
          <Button
            onClick={() => {
              setLoading(true);
              handleExportExcel();
            }}
          >
            {t('exportToExcel')}
          </Button>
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
              totalCount={dataCount}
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
