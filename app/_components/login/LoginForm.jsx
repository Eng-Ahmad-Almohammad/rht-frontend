'use client';

import { createLoginSchema } from '@/lib/zod';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import FormErrorField from '@/app/_components/FormErrorField';
import OTPPopup from './OTPPopup';
import { sendLoginOTP } from '@/lib/auth';
import LoadingProcess from '@/app/_components/LoadingProcess';
import { ToastContainer, toast } from 'react-toastify';

const LoginForm = () => {
  const { t, i18n } = useTranslation(['translation']);
  const [passwordToggle, setPasswordToggle] = useState(true);
  const [formErrors, setFormErrors] = useState([]);
  const [showOTP, setShowOTP] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [credentials, setCredentials] = useState({});

  const handleLogin = async e => {
    e.preventDefault();
    setFormErrors([]);
    setSubmit(true);
    const username = e.target.username.value;
    const password = e.target.password.value;
    const schema = createLoginSchema(t);

    const validatedFields = schema.safeParse({
      username,
      password
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
    } else {
      const response = await sendLoginOTP(
        { username, password },
        i18n.language
      );
      if (response === null) {
        toast.error(t('somethingWentWring'));
      } else {
        if (response.isOK) {
          setCredentials({ username, password });
          setShowOTP(true);
        } else {
          setFormErrors({ general: [response.error?.detail] });
        }
      }
    }
    setSubmit(false);
  };
  return (
    <>
      <form className=" w-full max-w-md" onSubmit={handleLogin}>
        <div className="flex justify-center mb-6">
          <Image
            src="/military-horizontal-logo.png"
            alt={t('militaryLogo')}
            width={300}
            height={100}
            quality={100}
          />
        </div>
        <h1 className="text-primary-lightBrown text-2xl font-bold mb-6 text-center">
          {t('signin')}
        </h1>
        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-medium mb-1">
            {t('username')} <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center mt-1 border bg-white border-gray-300 rounded p-2">
            <input
              type="username"
              id="username"
              className="w-full outline-none"
            />
          </div>
          <FormErrorField error={formErrors?.username} />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            {t('password')} <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center mt-1 border bg-white border-gray-300 rounded p-2">
            <input
              type={passwordToggle ? 'password' : 'text'}
              id="password"
              className="w-full outline-none"
            />
            <Image
              src={passwordToggle ? '/hide.png' : '/view.png'}
              width={25}
              height={25}
              alt="passwordToggle visibility"
              onClick={() => setPasswordToggle(!passwordToggle)}
              className="cursor-pointer ml-2"
            />
          </div>
          <FormErrorField error={formErrors?.password} />
          <FormErrorField
            error={formErrors?.general}
            className={'break-words max-w-[300px]'}
          />
        </div>
        <div className="h-[25px]  mb-5">
          <button
            type="submit"
            disabled={submit}
            className={`flex items-center justify-center w-full bg-primary-darkGreen text-white py-2 rounded-md hover:bg-primary-lightGreen px-4 ${submit ? 'cursor-not-allowed' : ''}`}
          >
            {submit ? (
              <LoadingProcess width={25} height={25} />
            ) : (
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-bold">{t('signin')}</span>
                <span>
                  <Image src="/login.png" alt="Logo" width={25} height={25} />
                </span>
              </div>
            )}
          </button>
        </div>
        <Link
          href={'/forget-password'}
          className="text-blue-500 hover:underline"
        >
          {t('forgetPassword')}
        </Link>
      </form>
      <OTPPopup
        isOpen={showOTP}
        onClose={() => setShowOTP(false)}
        username={credentials?.username}
        password={credentials?.password}
      />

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
    </>
  );
};

export default LoginForm;
