import { getYearRecord } from '@/lib/actions';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { toast } from 'react-toastify';
import { signOut } from 'next-auth/react';

const disabledFieldsClasses =
  'cursor-not-allowed mb-3 block w-full bg-gray-100 text-gray-500 border border-gray-300 rounded-md py-2 px-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400';

const SystemUser = ({ id }) => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const fetchAllYearData = async () => {
    setLoading(true);
    const response = await getYearRecord(id);
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setLoading(false);
        setData(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
    return { data };
  };

  useEffect(() => {
    fetchAllYearData();
  }, []);

  return (
    <>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <form className="grid grid-cols-1 gap-6 my-9">
          {data?.map((v, i) => (
            <div key={i} className="border-b border-primary-darkGreen py-12">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-1">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor={`userNameAr-${i}`}
                  >
                    {t('userNameAr')}
                  </label>
                  <input
                    disabled={true}
                    className={disabledFieldsClasses}
                    id={`userNameAr-${i}`}
                    type="text"
                    name={`userNameAr-${i}`}
                    value={v.user.full_name_ar}
                  />
                </div>
                <div className="col-span-1">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor={`militaryRank-${i}`}
                  >
                    {t('militaryRank')}
                  </label>
                  <input
                    disabled={true}
                    className={disabledFieldsClasses}
                    id={`militaryRank-${i}`}
                    type="text"
                    name={`militaryRank-${i}`}
                    value={
                      locale === 'ar'
                        ? v.user.military_rank.name_ar
                        : v.user.military_rank.name_en
                    }
                  />
                </div>
                <div className="col-span-1">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor={`fullName-${i}`}
                  >
                    {t('fullName')}
                  </label>
                  <input
                    disabled={true}
                    className={disabledFieldsClasses}
                    id={`fullName-${i}`}
                    type="text"
                    name={`fullName-${i}`}
                    value={v.user.username}
                  />
                </div>
                <div className="col-span-1">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor={`phoneNumber-${i}`}
                  >
                    {t('phoneNumber')}
                  </label>
                  <input
                    disabled={true}
                    className={disabledFieldsClasses}
                    id={`phoneNumber-${i}`}
                    type="text"
                    name={`phoneNumber-${i}`}
                    value={v.user.phone_number}
                  />
                </div>
              </div>
            </div>
          ))}
        </form>
      )}
    </>
  );
};

export default SystemUser;
