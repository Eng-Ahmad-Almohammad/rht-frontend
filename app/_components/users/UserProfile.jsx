'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { GetCurrentUserData } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from '@/auth';
import Loading from '@/app/_components/Loading';
import ChangePhone from './ChangePhone';

const UserProfile = ({ id }) => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const [userData, setUserData] = useState({});
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);
  const [fieldToChange, setFieldToChange] = useState('');
  const [update, setUpdate] = useState(false);

  const getUserData = async () => {
    const response = await GetCurrentUserData(id);

    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        signOut();
      } else if (status === 403) {
        toast.error('dontHavePermission');
      } else if (status === 200) {
        setUserData(responseBody);
        setLoading(false);
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };

  useEffect(() => {
    getUserData();
  }, [update]);
  const createUser = e => {
    e.preventDefault();
  };

  return (
    <div>
      {loading ? (
        <div className="flex justify-center items-center h-[92vh]">
          <Loading w={'[160px]'} h={'[160px]'} />
        </div>
      ) : (
        <div className="grid grid-cols-12 p-5 gap-4">
          <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
            <span>
              <Image
                src="/userProfile.png"
                quality={90}
                width={35}
                height={35}
                alt="logo"
              />
            </span>
            <span className="px-2">{t('profile')}</span>
          </div>
          <div className="bg-white col-start-1 col-span-12 rounded-md p-4 sm:p-6">
            <form
              id="ProfileUserForm"
              onSubmit={e => createUser(e)}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6"
            >
              <div className="col-span-1 px-2 sm:px-3 mb-4">
                <label
                  className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="full_name_ar"
                >
                  {t('userNameAr')} <span className="text-red-500">*</span>
                </label>
                <input
                  className="mb-3 appearance-none block w-full cursor-not-allowed text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  id="full_name_ar"
                  type="text"
                  name="full_name_ar"
                  disabled
                  value={userData?.full_name_ar}
                />
              </div>

              <div className="col-span-1 px-2 sm:px-3 mb-4">
                <label
                  className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="full_name_en"
                >
                  {t('userNameEn')} <span className="text-red-500">*</span>
                </label>
                <input
                  className="mb-3 appearance-none block w-full cursor-not-allowed text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  id="full_name_en"
                  type="text"
                  name="full_name_en"
                  disabled
                  value={userData?.full_name_en}
                />
              </div>

              <div className="col-span-1 px-2 sm:px-3 mb-4">
                <label
                  className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="username"
                >
                  {t('username')}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  className="mb-3 appearance-none block w-full cursor-not-allowed text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  id="username"
                  type="text"
                  name="username"
                  disabled
                  value={userData?.username}
                />
              </div>

              <div className="col-span-1 px-2 sm:px-3 mb-4">
                <label
                  className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="military_rank"
                >
                  {t('militaryRank')} <span className="text-red-500">*</span>
                </label>
                <input
                  className="mb-3 appearance-none block w-full cursor-not-allowed text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  id="username"
                  type="text"
                  name="username"
                  disabled
                  value={
                    locale === 'en'
                      ? userData?.military_rank.name_en
                      : userData?.military_rank.name_ar
                  }
                />
              </div>
              <div className="col-span-1 px-2 sm:px-3 mb-4">
                <label
                  className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="phone_number"
                >
                  {t('phoneNumber')} <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap md:flex-nowrap gap-3">
                  <input
                    className="mb-0 appearance-none flex-grow cursor-not-allowed text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="phone_number"
                    type="text"
                    name="phone_number"
                    disabled
                    value={userData?.phone_number}
                  />
                  <button
                    onClick={() => {
                      setFieldToChange('phone');
                      setShow(true);
                    }}
                    className="text-center bg-primary-darkGreen text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen w-full md:w-auto"
                  >
                    {t('changePhoneNum')}
                  </button>
                </div>
              </div>

              <div className="col-span-1 px-2 sm:px-3 mb-4">
                <label
                  className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="email"
                >
                  {t('email')}
                </label>
                <div className="flex flex-wrap md:flex-nowrap gap-3">
                  <input
                    className="mb-0 appearance-none flex-grow text-primary-darkGreen border cursor-not-allowed border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="email"
                    type="text"
                    name="email"
                    disabled
                    value={userData?.email}
                  />
                  <button
                    onClick={() => {
                      setFieldToChange('email');
                      setShow(true);
                    }}
                    className="text-center bg-primary-darkGreen text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen w-full md:w-auto"
                  >
                    {t('changeEmail')}
                  </button>
                </div>
              </div>

              <div className="col-span-1 px-2 sm:px-3 mb-4">
                <Link
                  href="/profile/change-password"
                  className="text-center bg-primary-darkGreen text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen w-full md:w-fit"
                >
                  {t('changePassword')}
                </Link>
              </div>
            </form>
          </div>
          <ChangePhone
            isOpen={show}
            onClose={() => setShow(false)}
            userID={id}
            isPhoneNumber={fieldToChange === 'phone'}
            update={update}
            setUpdate={setUpdate}
          />
        </div>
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
    </div>
  );
};

export default UserProfile;
