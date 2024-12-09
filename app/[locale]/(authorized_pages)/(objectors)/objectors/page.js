'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Table from '@/app/_components/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { GetUsersData } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';

const Page = () => {
  const [users, setUsers] = useState([]);
  const validations = 'translation';
  const { t } = useTranslation(['translation']);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(false);
  const { i18n } = useTranslation();
  const locale = i18n.language;

  const parseUserData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push({
        username: v.username,
        full_name_ar: locale === 'ar' ? v.full_name_ar : v.full_name_en,
        military_rank:
          locale === 'ar' ? v.military_rank.name_ar : v.military_rank.name_en,
        phone_number: v.phone_number,
        email: v.email,
        permissions:
          v.permissions.length > 0
            ? v.permissions.map(p =>
                locale === 'ar'
                  ? `${p.name_ar + '   /  '}`
                  : `${p.name_en + '   '}`
              )
            : '',
        is_active: v.is_active
          ? locale === 'ar'
            ? 'نعم'
            : 'Yes'
          : locale === 'ar'
            ? 'لا'
            : 'No',
        action: (
          <Link
            className="bg-primary-darkGreen text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
            href={`/user/${v.id}/`}
          >
            {t('edit')}
          </Link>
        )
      });
      setUsers(parsedData);
    });
    return parsedData;
  };

  const fetchUserData = async () => {
    setLoading(true);
    const response = await GetUsersData();
    let parsedData = [];
    if (response === null) {
      toast.error(t(`${validations}:failedToFetchUser`));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        // return "signOut({ callbackUrl: '/login' });"
      }
      if (status === 200) {
        const { results } = responseBody;
        parsedData = parseUserData(results);
      } else if (status === 403) {
        toast.error(t(`${validations}:youDoNotHavePermission`));
      } else {
        toast.error(t(`${validations}:contactAdmin`));
      }
    }
    return { parsedData };
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return (
    <>
      <div className="grid grid-cols-12 p-5 gap-4">
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('objectors')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <div className="flex flex-row gap-3">
            <input
              className="w-full p-2 border-collapse border border-gray-300 rounded-t-md"
              placeholder={t('search')}
            />
            <Link
              href="/new-objector"
              className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
            >
              {t('create')}
            </Link>
          </div>
          <Table
            rows={users}
            columns={[
              t('nationalNumber'),
              t('studentName'),
              t('originGovernorate'),
              t('phoneNumber'),
              t('residenceGovernorate'),
              t('secondaryBranch'),
              t('studentGPA'),
              t('acceptedUniversity'),
              t('acceptedSpecialization'),
              t('firstOption'),
              t('secondOption'),
              t('thirdOption'),
              t('fourthOption'),
              t('late'),

              ''
            ]}
          />
          <div className="flex justify-end mt-4">
            <nav className="flex items-center space-x-1">
              <button className="px-3 py-1 bg-gray-200 rounded-md">1</button>
              <button className="px-3 py-1 bg-gray-100">2</button>
              <button className="px-3 py-1 bg-gray-100">3</button>
              <button className="px-3 py-1 bg-gray-100">4</button>
              <button className="px-3 py-1 bg-gray-100">5</button>
            </nav>
          </div>
        </div>
      </div>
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
    </>
  );
};

export default Page;
