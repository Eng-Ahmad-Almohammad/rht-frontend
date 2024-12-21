'use client';

import { getUniversities } from '@/lib/actions';
import { useEffect, useState } from 'react';
import { signOut } from 'next-auth/react';
import { useTranslation } from 'react-i18next';
import { toast, ToastContainer } from 'react-toastify';
import Link from 'next/link';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { useParams } from 'next/navigation';

const UniversityList = () => {
  const [loading, setLoading] = useState(true);
  const [universities, setUniversities] = useState(false);
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const { id } = useParams();
  // eslint-disable-next-line consistent-return
  const fetchUniversities = async () => {
    setLoading(true);
    const response = await getUniversities();
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setUniversities(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUniversities();
  }, []);
  return (
    <>
      {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <LoadingOverlay w={'160px'} h={'160px'} />
        </div>
      ) : (
        <div className="font-bold text-white w-[256px]  max-h-[600px] overflow-y-auto">
          {universities.map((university, index) => (
            <Link
              key={index}
              href={`/settings/similar-majors/groups/${university.id}`}
              className={`block py-3 border-b border-white text-center bg-primary-darkGreen hover:bg-secondary-darkGold transition duration-300 ${university.id === id ? 'bg-secondary-darkGold' : ''}`}
            >
              {locale === 'ar' ? university.name_ar : university.name_en}
            </Link>
          ))}
          <ToastContainer
            position="top-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={locale === 'ar'}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </div>
      )}
    </>
  );
};

export default UniversityList;
