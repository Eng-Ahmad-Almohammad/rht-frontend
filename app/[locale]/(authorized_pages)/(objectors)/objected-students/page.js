'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Table from '@/app/_components/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { GetUsersData } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import Loading from '@/app/_components/Loading';
import { signOut } from 'next-auth/react';

const Page = () => {
  const [users, setUsers] = useState([]);
  const validations = 'translation';
  const { t } = useTranslation(['translation']);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const locale = i18n.language;

  const parseData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push([
        '',
        v.national_number,
        locale === 'ar'
          ? v?.accepted_student?.full_name_ar
          : v?.accepted_student?.full_name_en,
        locale === 'ar'
          ? v?.accepted_student?.original_gov?.name_ar
          : v?.accepted_student?.original_gov?.name_en,
        v?.accepted_student?.phone_number,
        locale === 'ar'
          ? v?.accepted_student?.residant_gov?.name_ar
          : v?.accepted_student?.residant_gov?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.high_school_certificate?.name_ar
          : v?.accepted_student?.high_school_certificate?.name_en,
        v?.accepted_student?.score,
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
      setUsers(parsedData);
    });
    return parsedData;
  };

  const fetchUserData = async () => {
    // const response = await GetUsersData();
    const response = { status: 200, responseBody: x };
    let parsedData = [];
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setLoading(false);
        const { results } = responseBody;
        parsedData = parseData(results);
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
      {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <Loading w={'160px'} h={'160px'} />
        </div>
      ) : (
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
                  href="/new-objected-student"
                  className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
                >
                  {t('create')}
                </Link>
              </div>
              <Table
                rows={users}
                columns={[
                  '',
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
                  t('fourthOption')
                ]}
              />
              <div className="flex justify-end mt-4">
                <nav className="flex items-center space-x-1">
                  <button className="px-3 py-1 bg-gray-200 rounded-md">
                    1
                  </button>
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
      )}
    </>
  );
};

export default Page;
