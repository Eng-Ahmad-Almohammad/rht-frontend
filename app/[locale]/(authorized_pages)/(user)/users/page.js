'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Table from '@/app/_components/tables/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { GetUsersData } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import Pagination from '@/app/_components/Pagination';
import { signOut } from 'next-auth/react';

const Page = () => {
  const validations = 'translation';
  const { t } = useTranslation(['translation']);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(false);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [rows, setRows] = useState(1);

  const parseUserData = data => {
    const parsedData = [];
    data.map((v, i) => {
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
        action: [
          <Link
            key={i}
            className="bg-primary-darkGreen text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
            href={`/user/${v.id}/`}
          >
            {t('edit')}
          </Link>
        ]
      });
      setRows(parsedData);
    });
    return parsedData;
  };

  const fetchUserData = async () => {
    setLoading(true);
    const response = await GetUsersData((currentPage - 1) * pageSize, pageSize);
    let parsedData = [];
    if (response === null) {
      toast.error(t(`${validations}:failedToFetchUser`));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        const { results } = responseBody;
        parsedData = parseUserData(results);
        setPageSize(5);
        setTotalCount(responseBody.count);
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
  }, [currentPage]);

  return (
    <>
      <div className="grid grid-cols-12 p-5 gap-4">
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('allUserPageTittle')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <div className="flex flex-row gap-3">
            {/* <input
              className="w-full p-2 border-collapse border border-gray-300 rounded-t-md"
              placeholder={t('search')}
            /> */}
            <Link
              href="/new-user"
              className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
            >
              {t('create')}
            </Link>
          </div>
          <Table
            rows={rows}
            columns={[
              t('username'),
              t('fullName'),
              t('militaryRank'),
              t('phoneNumber'),
              t('email'),
              t('permission'),
              t('isActive'),
              ''
            ]}
          />
          <Pagination
            totalCount={totalCount}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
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
