'use client';

import { UsernameSchema } from '@/lib/zod';
import Image from 'next/image';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import FormErrorField from '@/app/_components/FormErrorField';
import { useRouter } from 'next/navigation';
import { sendForgetPasswordOTP } from '@/lib/auth';
import { toast } from 'react-toastify';
import LoadingProcess from '@/app/_components/LoadingProcess';
import Link from 'next/link';

const UsernameForm = () => {
  const router = useRouter();
  const { t, i18n } = useTranslation(['translation']);
  const [formErrors, setFormErrors] = useState([]);
  const [username, setUsername] = useState('');
  const [loadingVerifyByPhone, setLoadingVerifyByPhone] = useState(false);
  const [loadingVerifyByEmail, setLoadingVerifyByEmail] = useState(false);

  const handleSubmit = async otpType => {
    if (otpType === 'phone') {
      setLoadingVerifyByPhone(true);
    } else {
      setLoadingVerifyByEmail(true);
    }
    setFormErrors([]);
    const schema = UsernameSchema(t);
    const validatedFields = schema.safeParse({
      username
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
    } else {
      // eslint-disable-next-line camelcase
      const is_phone_number = otpType === 'phone';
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
        const { status } = response;
        if (status === 404) {
          setFormErrors({ username: [t('invalidUsername')] });
          setLoadingVerifyByEmail(false);
          setLoadingVerifyByPhone(false);
          return;
        }
        if (status === 201) {
          sessionStorage.setItem('username', username);
          sessionStorage.setItem('verifyBy', otpType);
          router.push('/forget-password-otp');
          router.refresh();
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    }
    setLoadingVerifyByEmail(false);
    setLoadingVerifyByPhone(false);
  };
  return (
    <div className=" w-full max-w-md">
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
        {t('forgetPasswordTitle')}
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
            onChange={e => setUsername(e.target.value)}
          />
        </div>
        <FormErrorField error={formErrors?.username} />
      </div>
      <div className="flex gap-3">
        <button
          disabled={loadingVerifyByPhone || loadingVerifyByEmail}
          onClick={() => handleSubmit('phone')}
          className={`text-center bg-primary-darkGreen text-white py-2 rounded-md hover:bg-primary-lightGreen px-3 ${loadingVerifyByPhone || loadingVerifyByEmail ? 'cursor-not-allowed' : ''}`}
        >
          {loadingVerifyByPhone ? (
            <LoadingProcess width={50} height={25} />
          ) : (
            t('verifyByPhone')
          )}
        </button>

        <button
          disabled={loadingVerifyByPhone || loadingVerifyByEmail}
          onClick={() => handleSubmit('email')}
          className={`text-center  bg-primary-darkGreen text-white py-2 rounded-md hover:bg-primary-lightGreen px-3 ${loadingVerifyByPhone || loadingVerifyByEmail ? 'cursor-not-allowed' : ''}`}
        >
          {loadingVerifyByEmail ? (
            <LoadingProcess width={50} height={25} />
          ) : (
            t('verifyByEmail')
          )}
        </button>
      </div>
      <div className="mt-5">
        <Link href={'/login'} className="text-blue-500 hover:underline">
          {t('signin')}
        </Link>
      </div>
    </div>
  );
};

export default UsernameForm;
