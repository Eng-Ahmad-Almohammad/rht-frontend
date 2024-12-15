'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import FormErrorField from '@/app/_components/FormErrorField';
import { changePasswordSchema } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import { signOut } from 'next-auth/react';

import { toast, ToastContainer } from 'react-toastify';
import LoadingProcess from '@/app/_components/LoadingProcess';
import { useRouter } from 'next/navigation';
import { changePassword } from '@/lib/auth';
import Link from 'next/link';

const AdminChangePassword = ({ id }) => {
  const { t } = useTranslation(['translation']);
  const tranValidation = changePasswordSchema(t);
  const { i18n } = useTranslation();

  const locale = i18n.language;

  const validations = 'translation';
  const router = useRouter();

  const [formErrors, setFormErrors] = useState([]);

  const [loading, setLoading] = useState(false);
  const [passwordToggle, setPasswordToggle] = useState(true);

  // eslint-disable-next-line consistent-return
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    const validatedFields = tranValidation.safeParse({
      password: password,
      confirmPassword: confirmPassword
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
    } else {
      setFormErrors([]);
      const change_password = {
        password: password
      };
      const response = await changePassword(id, change_password);
      if (response === null) {
        toast.error(t(`${validations}:failedToUpdatePassword`));
        setLoading(false);
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          return signOut();
        }
        if (status === 200) {
          toast.success(t(`${validations}:passwordHasBeenUpdatedSuccessfully`));
          setLoading(false);
          setTimeout(() => {
            router.push('/users');
          }, 3000);
        } else if (status === 400) {
          setFormErrors(responseBody);
        } else if (status === 403) {
          toast.error(t(`${validations}:youDoNotHavePermission`));
          setLoading(false);
        } else {
          toast.error(t(`${validations}:contactAdmin`));
          setLoading(false);
        }
      }
    }
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className=" col-span-12 sm:col-start-3 sm:col-end-11 lg:col-start-5 lg:col-end-9 rounded-md p-4 sm:p-6">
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
          <span className="px-2">{t('pageTittleChangePassword')}</span>
        </div>
        <div className="bg-white col-span-12 sm:col-start-3 sm:col-end-11 lg:col-start-5 lg:col-end-9 rounded-md p-4 sm:p-6">
          <form
            id="ChangePasswordForm"
            onSubmit={e => handleSubmit(e)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6"
          >
            {/* Password Input */}
            <div className="col-span-1 sm:col-span-2 px-2 sm:px-3">
              {/* Password Input */}
              <label
                className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                htmlFor="password"
              >
                {t('newPassword')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  className="appearance-none block w-full bg-white text-primary-darkGreen border border-gray-300 rounded py-3 px-4 leading-tight focus:outline-none focus:ring focus:border-primary focus:ring-opacity-50"
                  id="password"
                  type={passwordToggle ? 'password' : 'text'}
                  name="password"
                />
                <Image
                  src={passwordToggle ? '/hide.png' : '/view.png'}
                  width={25}
                  height={25}
                  alt={passwordToggle ? 'Hide password' : 'Show password'}
                  onClick={() => setPasswordToggle(!passwordToggle)}
                  className={`absolute ${locale === 'ar' ? 'left-3' : 'right-3'} top-1/2 transform -translate-y-1/2 cursor-pointer`}
                />
              </div>
              <FormErrorField error={formErrors?.password} />
            </div>

            {/* Confirm Password Input */}
            <div className="col-span-1 sm:col-span-2 px-2 sm:px-3">
              <label
                className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                htmlFor="confirmPassword"
              >
                {t('confirmPassword')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  className="appearance-none block w-full bg-white text-primary-darkGreen border border-gray-300 rounded py-3 px-4 leading-tight focus:outline-none focus:ring focus:border-primary focus:ring-opacity-50"
                  id="confirmPassword"
                  type={passwordToggle ? 'password' : 'text'}
                  name="confirmPassword"
                />
                <Image
                  src={passwordToggle ? '/hide.png' : '/view.png'}
                  width={25}
                  height={25}
                  alt={passwordToggle ? 'Hide password' : 'Show password'}
                  onClick={() => setPasswordToggle(!passwordToggle)}
                  className={`absolute ${locale === 'ar' ? 'left-3' : 'right-3'} top-1/2 transform -translate-y-1/2 cursor-pointer`}
                />
                {}
              </div>
              <FormErrorField error={formErrors?.confirmPassword} />
            </div>
          </form>

          <div className="flex flex-wrap gap-3 justify-between px-2 sm:px-3">
            <Link
              href={`/user/${id}`}
              className="bg-primary-red p-3 text-white text-center rounded-md min-w-24 hover:bg-red-500"
            >
              {t('cancel')}
            </Link>
            <button
              disabled={loading}
              form="ChangePasswordForm"
              type="submit"
              className={`min-w-[100px] flex justify-center items-center text-center bg-primary-darkGreen w-full sm:w-auto text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen ${loading ? 'cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <LoadingProcess width={50} height={25} />
              ) : (
                t('changePassword')
              )}
            </button>
          </div>
        </div>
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
    </div>
  );
};

export default AdminChangePassword;
