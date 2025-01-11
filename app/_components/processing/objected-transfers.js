import { getObjectedStudentsType, startTransfareProcess } from '@/lib/actions';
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
  const [filters, setFilters] = useState({
    national_number: ''
  });
  const [debouncedValue, setDebouncedValue] = useState(filters);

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
        v?.accept_type || '',
        v.choice_one
          ? locale === 'ar'
            ? `${v?.choice_one?.university?.name_ar} / ${v?.choice_one?.name_ar}`
            : `${v?.choice_one?.university?.name_en} / ${v?.choice_one?.name_en}`
          : '',
        v.choice_two
          ? locale === 'ar'
            ? `${v?.choice_two?.university?.name_ar} / ${v?.choice_two?.name_ar}`
            : `${v?.choice_two?.university?.name_en} / ${v?.choice_two?.name_en}`
          : '',
        v.choice_three
          ? locale === 'ar'
            ? `${v?.choice_three?.university?.name_ar} / ${v?.choice_three?.name_ar}`
            : `${v?.choice_three?.university?.name_en} / ${v?.choice_three?.name_en}`
          : '',
        v.choice_four
          ? locale === 'ar'
            ? `${v?.choice_four?.university?.name_ar} / ${v?.choice_four?.name_ar}`
            : `${v?.choice_four?.university?.name_en} / ${v?.choice_four?.name_en}`
          : ''
      ]);
    });
    return parsedData;
  };

  const getObjectedStudents = async certificate_type => {
    const responseData = await getObjectedStudentsType(
      certificate_type,
      (currentPage - 1) * pageSize,
      pageSize,
      filters
    );
    if (responseData.status === 401) {
      signOut();
      return;
    } else if (responseData.status === 200) {
      setDataCount(responseData.responseBody.count);
      const parsedData = await parseData(
        responseData.responseBody.results,
        locale
      );
      setParsedData(parsedData);
      setPageSize(100);
      setLoading(false);
    } else {
      setLoading(false);
      toast.error(t('contactAdmin'));
    }
  };

  const startTransfare = async () => {
    if (certificate_type === 1) {
      startTransfareProcess(certificate_type)
        .then(response => {
          if (response === null) {
            toast.error(t('somethingWentWring'));
          } else {
            const { status } = response;
            if (status === 401) {
              signOut();
            } else if (status === 403) {
              toast.error(t('youDoNotHavePermission'));
            } else if (status === 200) {
              toast.success(t('tranferFinished'));
            } else if (status === 400) {
              toast.error(t('noStudentToTransfer'));
            } else {
              toast.error(t('contactAdmin'));
            }
          }
        })
        .catch(() => {
          toast.error(t('somethingWentWring'));
        });

      // Redirect immediately after initiating the API call
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } else {
      const response = await startTransfareProcess(certificate_type);
      if (response === null) {
        toast.error(t('somethingWentWring'));
        setLoading(false);
      }
      const { status } = response;
      if (status === 401) {
        setLoading(false);
        signOut();
        return;
      }
      if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setLoading(false);
      } else if (status === 200) {
        toast.success(t('tranferFinished'));
        setLoading(false);
      } else if (status === 400) {
        toast.error(t('noStudentToTransfer'));
        setLoading(false);
      } else {
        const { status } = response;
        if (status === 401) {
          setLoading(false);
          signOut();
          return;
        }
        if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
          setLoading(false);
        } else if (status === 200) {
          toast.success(t('tranferFinished'));
          setLoading(false);
        } else if (status === 400) {
          toast.error(t('noStudentToTransfer'));
          setLoading(false);
        } else {
          toast.error(t('contactAdmin'));
          setLoading(false);
        }
      }
    }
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
    getObjectedStudents(certificate_type);
    if (debouncedValue) {
      getObjectedStudents(certificate_type);
    }
  }, [certificate_type, currentPage, debouncedValue]);

  if (!parsedData) {
    return <LoadingOverlay w={'160px'} h={'160px'} />;
  }

  return (
    <>
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
      {parsedData ? (
        <>
          <div className="grid grid-cols-12 ">
            <input
              type="search"
              placeholder={t('searchByNationalNumber')}
              className="border border-primary-darkGreen rounded-md p-2 w-full col-span-10 h-12 my-4"
              onChange={e => setFilters({ national_number: e.target.value })}
            />
            <Button
              btnType="button"
              className="col-span-2"
              onClick={() => {
                setLoading(true);
                startTransfare();
              }}
            >
              {t('startTransfers')}
            </Button>
          </div>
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
                t('AcceptType'),
                t('firstOption'),
                t('secondOption'),
                t('thirdOption'),
                t('forthOption')
              ]}
            />
            <Pagination
              totalCount={dataCount}
              pageSize={pageSize}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </>
      ) : (
        <>
          <Button disabled>{t('startTransfers')}</Button>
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
