import {
  exportStudentResultExecl,
  getStudentResultByCertificateType
} from '@/lib/actions';
import { useEffect, useState } from 'react';
import Table from '@/app/_components/tables/Table';
import Pagination from '@/app/_components/Pagination';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';

const FinalResultsReport = ({ certificate_type }) => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const [currentPage, setCurrentPage] = useState(1);
  const [dataCount, setDataCount] = useState();
  const [parsedData, setParsedData] = useState([]);
  const [pageSize, setPageSize] = useState(100);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    national_number: '',
    year: '',
    major_code: ''
  });
  const [debouncedValue, setDebouncedValue] = useState(filters);

  const parseData = async (data, locale) => {
    const parsedData = [];
    await data.map(v => {
      parsedData.push([
        locale === 'ar'
          ? v?.accepted_student?.original_gov?.name_ar || ''
          : v?.accepted_student?.original_gov?.name_en || '',
        v.accepted_student.national_number || '',
        locale === 'ar'
          ? v?.accepted_student?.full_name_ar || ''
          : v?.accepted_student?.full_name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.certificate_type?.name_ar || ''
          : v?.accepted_student?.certificate_type?.name_en || '',
        locale === 'ar'
          ? v?.accepted_student?.residant_gov?.name_ar || ''
          : v?.accepted_student?.residant_gov?.name_en || '',
        v?.accepted_student?.score,
        v?.new_major_code,
        v.new_major
          ? locale === 'ar'
            ? `${v?.new_major?.university?.name_ar || ''} / ${v?.new_major?.name_ar || ''}`
            : `${v?.new_major?.university?.name_en || ''} / ${v?.new_major?.name_en || ''}`
          : '',
        v?.transfer_result_display || '',
        v?.accepted_student?.major?.code || '',
        locale === 'ar'
          ? `${v?.accepted_student?.major?.university?.name_ar || ''} / ${v?.accepted_student?.major?.name_ar || ''}`
          : `${v?.accepted_student?.major?.university?.name_en || ''} / ${v?.accepted_student?.major?.name_en || ''}`
      ]);
    });
    return parsedData;
  };

  const getResults = async certificate_type => {
    const response = await getStudentResultByCertificateType(
      certificate_type,
      (currentPage - 1) * pageSize,
      pageSize,
      filters,
      locale
    );
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        signOut();
        return;
      } else if (status === 200) {
        setDataCount(responseBody.count);
        const parsedData = await parseData(responseBody.results, locale);
        setParsedData(parsedData);
        setPageSize(100);
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(filters);
      setCurrentPage(1);
    }, 1000);
    return () => {
      clearTimeout(handler);
    };
  }, [filters]);

  useEffect(() => {
    setLoading(true);
    getResults(certificate_type);
    if (debouncedValue) {
      getResults(certificate_type);
    }
  }, [certificate_type, currentPage, debouncedValue]);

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
    const response = await exportStudentResultExecl(locale, filters.year);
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
      {loading && <LoadingOverlay width={50} height={25} />}

      <div className="text-sm">
        <div className="grid grid-cols-12 gap-3">
          <input
            type="search"
            placeholder={t('searchByNationalNumber')}
            className="border border-primary-darkGreen rounded-md p-2 w-full col-start-1 col-span-3 h-12 my-4"
            onChange={e =>
              setFilters({
                national_number: e.target.value,
                year: filters.year,
                major_code: filters.major_code
              })
            }
          />
          <input
            type="search"
            placeholder={t('searchByYear')}
            className="border border-primary-darkGreen rounded-md p-2 w-full col-start-4 col-span-3 h-12 my-4"
            onChange={e =>
              setFilters({
                national_number: filters.national_number,
                major_code: filters.major_code,
                year: e.target.value
              })
            }
          />
          <input
            type="search"
            placeholder={t('searchByMajorCode')}
            className="border border-primary-darkGreen rounded-md p-2 w-full col-start-7 col-span-3 h-12 my-4"
            onChange={e =>
              setFilters({
                national_number: filters.national_number,
                year: filters.year,
                major_code: e.target.value
              })
            }
          />
          <button
            className="text-center  bg-primary-darkGreen min-w-24 h-12 my-4 text-white p-2 rounded-md hover:bg-primary-hoverDarkGreen col-start-10 col-span-2"
            onClick={() => {
              setLoading(true);
              handleExportExcel();
            }}
          >
            {t('exportToExcel')}
          </button>
        </div>
        <Table
          rows={parsedData}
          columns={[
            t('originGovernorate'),
            t('nationalNumber'),
            t('studentName'),
            t('certificateType'),
            t('residenceGovernorate'),
            t('studentGPA'),
            t('acceptedOptionCode'),
            t('acceptableOption'),
            t('note'),
            t('majorCode'),
            t('acceptedSpecialization')
          ]}
        />

        <Pagination
          totalCount={dataCount}
          pageSize={pageSize}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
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
    </>
  );
};

export default FinalResultsReport;
