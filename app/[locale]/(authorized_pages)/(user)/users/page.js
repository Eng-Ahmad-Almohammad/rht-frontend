'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Table from '@/app/_components/tables/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { getUsersData } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import Pagination from '@/app/_components/Pagination';
import { signOut } from 'next-auth/react';
import Button from '@/app/_components/button';
import LoadingOverlay from '@/app/_components/loading-overlay';

const Page = () => {
  const { t } = useTranslation(['translation']);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [rows, setRows] = useState(1);

  const [filters, setFilters] = useState([]);
  const [debouncedValue, setDebouncedValue] = useState(filters);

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
          <Button
            btnType="link"
            icon="/edit.png"
            size="icon"
            iconPosition="left"
            key={i}
            className="bg-primary-darkGreen text-white px-4 py-2 rounded hover:bg-primary-hoverDarkGreen"
            url={`/user/${v.id}/`}
          />
        ]
      });
      setRows(parsedData);
    });
    return parsedData;
  };

  // eslint-disable-next-line consistent-return
  const fetchUserData = async () => {
    const response = await getUsersData(
      (currentPage - 1) * pageSize,
      5,
      filters
    );
    if (response === null) {
      setLoading(false);
      toast.error(t('failedToFetchUser'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        setLoading(false);
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        const { results } = responseBody;
        const data = parseUserData(results);
        setRows(data);
        setTotalCount(responseBody.count);
        setPageSize(5);
        setLoading(false);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setLoading(false);
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(filters);
      setCurrentPage(0);
    }, 1000);
    return () => {
      clearTimeout(handler);
    };
  }, [filters]);

  useEffect(() => {
    fetchUserData();

    if (debouncedValue) {
      fetchUserData();
    }
  }, [currentPage, debouncedValue]);

  return (
    <>
      <div className="grid grid-cols-12 p-5 gap-4">
        {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('allUserPageTittle')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <div className="flex flex-row gap-1 items-center">
            <input
              type="search"
              placeholder={t('searchByUserName')}
              className="border border-primary-darkGreen rounded-md p-2 w-full"
              onChange={e => setFilters(e.target.value)}
            />
            <Button btnType="link" url="/new-user">
              {t('create')}
            </Button>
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
