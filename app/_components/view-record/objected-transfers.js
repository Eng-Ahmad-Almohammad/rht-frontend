/* eslint-disable no-unused-vars */
import { getObjectedStudentsType } from '@/lib/actions';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { signOut } from 'next-auth/react';
import { toast } from 'react-toastify';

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
      pageSize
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
      setPageSize(responseData.responseBody.results.length);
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
    return <LoadingOverlay w={'160px'} h={'160px'} />;
  }
  const disabledFieldsClasses =
    'cursor-not-allowed mb-3 block w-full bg-gray-100 text-gray-500 border border-gray-300 rounded-md py-2 px-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400';

  return (
    <form id="AddUserForm" className="grid grid-cols-2 gap-4 my-9">
      <div className="col-span-1 px-3 mb-4">
        <label
          className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
          htmlFor="userNameAr"
        >
          {t('userNameAr')}
        </label>
        <input
          disabled={true}
          className={disabledFieldsClasses}
          id="userNameAr"
          type="text"
          name="userNameAr"
        />
      </div>
      <div className="col-span-1 px-3 mb-4">
        <label
          className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
          htmlFor="militaryRank"
        >
          {t('militaryRank')}
        </label>
        <input
          disabled={true}
          className={disabledFieldsClasses}
          id="militaryRank"
          type="text"
          name="militaryRank"
        />
      </div>
      <div className="col-span-1 px-3 mb-4">
        <label
          className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
          htmlFor="fullName"
        >
          {t('fullName')}
        </label>
        <input
          disabled={true}
          className={disabledFieldsClasses}
          id="fullName"
          type="text"
          name="fullName"
        />
      </div>
      <div className="col-span-1 px-3 mb-4">
        <label
          className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
          htmlFor="phoneNumber"
        >
          {t('phoneNumber')}
        </label>
        <input
          disabled={true}
          className={disabledFieldsClasses}
          id="phoneNumber"
          type="text"
          name="phoneNumber"
        />
      </div>
    </form>
  );
};

export default ObjectedTransfers;
