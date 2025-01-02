'use client';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import FormErrorField from '@/app/_components/FormErrorField';
import { changePasswordSchema } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import { getSession, signOut } from 'next-auth/react';
import { UpdateProfile } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import OTPPopup from '@/app/_components/user/OTPPopup';
import LoadingProcess from '@/app/_components/LoadingProcess';

const ChangePassword = () => {
  const { t, i18n } = useTranslation(['translation']);
  const [session, setSession] = useState();
  const [showOTP, setShowOTP] = useState(false);
  const [password, setPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passwordToggle, setPasswordToggle] = useState(true);
  const [confirmPasswordToggle, setConfirmPasswordToggle] = useState(true);

  const [formErrors, setFormErrors] = useState([]);
  const setUserSession = async () => {
    setSession(await getSession());
  };

  useEffect(() => {
    setUserSession();
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    setFormErrors([]);
    setLoading(true);
    const tranValidation = changePasswordSchema(t);

    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;
    const verifiedBy = e.target.verifiedBy.value;

    const validatedFields = tranValidation.safeParse({
      password: password,
      confirmPassword: confirmPassword
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
    } else {
      const response = await UpdateProfile(
        {
          is_phone_number: verifiedBy === 'phone_number',
          new_password: password
        },
        i18n.language
      );
      if (response === null) {
        toast.error(t('somethingWentWring'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          signOut();
          return;
        }
        if (status === 201) {
          setPassword(password);
          setShowOTP(true);
        } else if (status === 400) {
          setFormErrors(responseBody);
        } else {
          toast.error(t('contactAdmin'));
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
          onSubmit={e => handleSubmit(e)}
          id="otp"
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
            <div className="flex items-center mt-1 border bg-white border-gray-300 rounded p-2">
              <input
                type={passwordToggle ? 'password' : 'text'}
                id="password"
                name="password"
                className="appearance-none block w-full bg-white text-primary-darkGreen  border-gray-200  py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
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
          </div>

          {/* Confirm Password Input */}
          <div className="col-span-1 sm:col-span-2 px-2 sm:px-3">
            <label
              className="block tracking-wide text-primary-darkGreen font-bold mb-2"
              htmlFor="confirmPassword"
            >
              {t('confirmPassword')} <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center mt-1 border bg-white border-gray-300 rounded p-2">
              <input
                type={confirmPasswordToggle ? 'password' : 'text'}
                id="confirmPassword"
                name="confirmPassword"
                className="appearance-none block w-full bg-white text-primary-darkGreen  border-gray-200 py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              />
              <Image
                src={confirmPasswordToggle ? '/hide.png' : '/view.png'}
                width={25}
                height={25}
                alt="confirmPasswordToggle visibility"
                onClick={() => setConfirmPasswordToggle(!confirmPasswordToggle)}
                className="cursor-pointer ml-2"
              />
            </div>
            <FormErrorField error={formErrors?.confirmPassword} />
          </div>

          {/* Verification Radio Buttons */}
          <div className="col-span-1 sm:col-span-2 px-2 sm:px-3">
            <label
              className="block tracking-wide text-primary-darkGreen font-bold mb-2"
              htmlFor="verifiedBy"
            >
              {t('verifiedBy')} <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap gap-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="verifiedBy"
                  value="phone_number"
                  defaultChecked
                  className="cursor-pointer form-radio text-primary-darkGreen"
                />
                <span className="ml-2 px-2 text-gray-700">
                  {t('phoneNumber')}
                </span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="verifiedBy"
                  value="email"
                  className="cursor-pointer form-radio text-primary-darkGreen"
                />
                <span className="ml-2 px-2 text-gray-700">{t('email')}</span>
              </label>
            </div>
          </div>
        </form>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-between px-2 sm:px-3">
          <Link
            href={`/profile/${session?.user?.id}`}
            className="bg-primary-red  w-full sm:w-[85px] p-3 text-white text-center rounded-md hover:bg-red-500"
          >
            {t('cancel')}
          </Link>
          <button
            form="otp"
            type="submit"
            className="flex justify-center text-center bg-primary-darkGreen  w-full sm:w-[85px] text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
          >
            {loading ? <LoadingProcess width={25} height={25} /> : t('confirm')}
          </button>
        </div>
      </div>
      <OTPPopup
        isOpen={showOTP}
        onClose={() => setShowOTP(false)}
        password={password}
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
    </div>
  );
};

export default ChangePassword;
