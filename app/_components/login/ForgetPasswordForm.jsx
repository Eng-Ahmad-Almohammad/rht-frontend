'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import FormErrorField from '@/app/_components/FormErrorField';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ForgetPasswordSchema } from '@/lib/zod';
import LoadingProcess from '@/app/_components/LoadingProcess';
import { forgetPassword, sendForgetPasswordOTP } from '@/lib/auth';
import { toast } from 'react-toastify';

const ForgetPasswordForm = () => {
  const router = useRouter();
  const { t, i18n } = useTranslation(['translation']);
  const [toggle, setToggle] = useState(true);
  const [confirmToggle, setConfirmToggle] = useState(true);
  const [formErrors, setFormErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [resend, setResend] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setFormErrors([]);
    // eslint-disable-next-line camelcase
    const otp_number = e.target.otp_number.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    const schema = ForgetPasswordSchema(t);
    const validatedFields = schema.safeParse({
      // eslint-disable-next-line camelcase
      otp_number,
      password,
      confirmPassword
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
    } else {
      const response = await forgetPassword(
        {
          // eslint-disable-next-line camelcase
          new_password: password,
          // eslint-disable-next-line camelcase
          otp_number,
          username: sessionStorage.getItem('username')
        },
        i18n.language
      );
      if (response === null) {
        toast.error(t('failedToResetPassword'));
      } else {
        const { status, responseBody } = response;
        if (status === 400) {
          setFormErrors(responseBody);
        } else if (status === 200) {
          toast.success(t('successResetPassword'));
          sessionStorage.removeItem('username');
          sessionStorage.removeItem('verifyBy');
          setTimeout(() => {
            router.push('/login');
            router.refresh();
          }, 5000);
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    }
    setLoading(false);
  };

  const handleResendOTP = async () => {
    setResend(true);
    // eslint-disable-next-line camelcase
    const is_phone_number = 'phone' === sessionStorage.getItem('verifyBy');
    const username = sessionStorage.getItem('username');
    const response = await sendForgetPasswordOTP(
      {
        username,
        // eslint-disable-next-line camelcase
        is_phone_number
      },
      i18n.language
    );
    if (response === null) {
      toast.error(t('failedToSendOTP'));
    } else {
      const { status, responseBody } = response;
      if (status === 404) {
        setFormErrors({ username: [t('invalidUsername')] });
        return;
      }
      if (status === 201) {
        // eslint-disable-next-line no-unused-expressions
        responseBody?.error?.[0] !== undefined
          ? (toast.warning(responseBody.error[0]), setResend(false))
          : toast.success(t('otpIsSent'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };

  return (
    <form className=" w-full max-w-md" onSubmit={handleSubmit}>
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
        OTP
      </h1>
      <div className="mb-4">
        <label htmlFor="otp_number" className="block text-sm font-medium mb-1">
          {t('verificationCode')}
          <span className="text-red-500">*</span>
        </label>
        <div className="flex mt-1">
          <div className="flex content-between items-center  border bg-white border-gray-300 rounded-r p-2">
            <input
              maxLength={6}
              type="text"
              id="otp_number"
              className=" outline-none"
            />
          </div>
          <div
            className={`flex justify-center items-center text-center w-full cursor-pointer max-h-[42px] bg-primary-darkGreen text-white rounded-l ${resend ? 'cursor-not-allowed' : ''}`}
          >
            <button
              onClick={handleResendOTP}
              className={`w-full h-full ${resend ? 'cursor-not-allowed' : ''}`}
              disabled={resend}
            >
              {t('resend')}
            </button>
          </div>
        </div>
        <FormErrorField
          className={'break-words max-w-[300px]'}
          error={formErrors?.otp_number}
        />
      </div>
      <div className="mb-4">
        <label htmlFor="password" className="block text-sm font-medium mb-1">
          {t('newPassword')} <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center mt-1 border bg-white border-gray-300 rounded p-2">
          <input
            type={toggle ? 'password' : 'text'}
            id="password"
            className="w-full outline-none"
          />
          <Image
            src={toggle ? '/hide.png' : '/view.png'}
            width={25}
            height={25}
            alt="toggle visibility"
            onClick={() => setToggle(!toggle)}
            className="cursor-pointer ml-2"
          />
        </div>
        <FormErrorField
          className={'break-words max-w-[300px]'}
          error={formErrors?.password}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="confirmPassword"
          className="block text-sm font-medium mb-1"
        >
          {t('confirmNewPassword')} <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center mt-1 border bg-white border-gray-300 rounded p-2">
          <input
            type={confirmToggle ? 'password' : 'text'}
            id="confirmPassword"
            className="w-full outline-none"
          />
          <Image
            src={confirmToggle ? '/hide.png' : '/view.png'}
            width={25}
            height={25}
            alt="toggle visibility"
            onClick={() => setConfirmToggle(!confirmToggle)}
            className="cursor-pointer ml-2"
          />
        </div>
        <FormErrorField
          className={'break-words max-w-[300px]'}
          error={formErrors?.confirmPassword}
        />
      </div>
      <div className="text-center max-h-[42px] w-full bg-primary-darkGreen text-white rounded-md hover:bg-primary-lightGreen mb-3">
        <button
          disabled={loading}
          type="submit"
          className={`w-full text-center h-full bg-primary-darkGreen text-white py-2 rounded-md hover:bg-primary-lightGreen px-3 ${loading ? 'cursor-not-allowed' : ''}`}
        >
          {loading ? <LoadingProcess width={50} height={25} /> : t('confirm')}
        </button>
      </div>
      <Link href={'/login'} className="text-blue-500 hover:underline">
        {t('signin')}
      </Link>
    </form>
  );
};

export default ForgetPasswordForm;
