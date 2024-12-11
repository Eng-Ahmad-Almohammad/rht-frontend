'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import FormErrorField from '@/app/_components/FormErrorField';
import { changePasswordSchema } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import { changePassword } from '@/lib/auth';
import { getSession, signOut } from 'next-auth/react';

import { toast } from 'react-toastify';
import LoadingProcess from '@/app/_components/LoadingProcess';

const ChangePassword = () => {
  const { t } = useTranslation(['translation']);
  const tranValidation = changePasswordSchema(t);

  const [formErrors, setFormErrors] = useState([]);
  const [loading, setLoading] = useState(false);

  const [session, setSession] = useState();
  const setUserSession = async () => {
    setSession(await getSession());
  };

  useEffect(() => {
    setUserSession();
  }, []);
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
      const response = await changePassword(session?.user?.id, { password });
      if (response === null) {
        toast.error(t('somethingWentWring'));
      } else {
        if (response.isOK) {
          signOut();
        } else {
          setFormErrors({ password: [response.error?.password] });
        }
      }
    }
    setLoading(false);
  };

  return (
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
        <span className="px-2">{t('pageTittleChangePassword')}</span>
      </div>
      <div className="bg-white col-span-12 sm:col-start-3 sm:col-end-11 lg:col-start-5 lg:col-end-9 rounded-md p-4 sm:p-6">
        <form
          id="AddUserForm"
          onSubmit={e => handleSubmit(e)}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6"
        >
          {/* Password Input */}
          <div className="col-span-1 sm:col-span-2 px-2 sm:px-3">
            <label
              className="block tracking-wide text-primary-darkGreen font-bold mb-2"
              htmlFor="password"
            >
              {t('newPassword')} <span className="text-red-500">*</span>
            </label>
            <input
              className="appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="password"
              type="password"
              name="password"
            />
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
            <input
              className="appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="confirmPassword"
              type="password"
              name="confirmPassword"
            />
            <FormErrorField error={formErrors?.confirmPassword} />
          </div>
        </form>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-end px-2 sm:px-3">
          <button
            disabled={loading}
            form="AddUserForm"
            type="submit"
            className={`min-w-[230px] flex justify-center items-center text-center bg-primary-darkGreen w-full sm:w-auto text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen ${loading ? 'cursor-not-allowed' : ''}`}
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
  );
};

export default ChangePassword;
