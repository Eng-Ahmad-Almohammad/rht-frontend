'use client';

import Waves from '@/app/_components/animations/waves/waves';
import { GetSystemStatus } from '@/lib/actions';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { signOut } from 'next-auth/react';
import { toast } from 'react-toastify';
import Button from '@/app/_components/button';

const SystemLocked = () => {
  const { t } = useTranslation('translation');
  const [systemLock, setSystemLock] = useState(true);
  const [lockType, setLockType] = useState(null);

  const checkSystemStatus = async () => {
    const response = await GetSystemStatus(new Date().getFullYear());
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        signOut();
        return;
      }
      if (status === 200) {
        const allKeysFalse = Object.values(responseBody).every(
          value => value === false
        );
        if (allKeysFalse) {
          setSystemLock(false);
        }
        let lockType = 1;
        if (
          responseBody.transfer_lock &&
          !responseBody.first_approved &&
          !responseBody.high_education_approved
        ) {
          lockType = 1;
        } else if (
          responseBody.first_approved &&
          !responseBody.transfer_lock &&
          !responseBody.high_education_approved
        ) {
          lockType = 2;
        } else if (
          responseBody.high_education_approved &&
          !responseBody.transfer_lock
        ) {
          lockType = 3;
        }
        setLockType(lockType);
      }
    }
  };

  useEffect(() => {
    checkSystemStatus();

    const interval = setInterval(() => {
      checkSystemStatus();
    }, 30000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] bg-primary-bgPage">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {systemLock ? t('systemLocked') : t('systemOpen')}
        </h1>
        {systemLock ? (
          <p className="text-lg text-gray-600">
            {lockType === 1
              ? t('systemLockedMSG')
              : lockType === 2
                ? t('systemIsWaitingForHeighEducation')
                : lockType === 3
                  ? t('systemIsWaitingForFinalDecision')
                  : ''}
          </p>
        ) : (
          ''
        )}
        <div className="mt-6">
          {systemLock ? (
            <svg
              className="animate-spin h-8 w-8 text-gray-600 mx-auto"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="#3E4B39"
                d="M4 12a8 8 0 018-8V0C6.477 0 2 4.477 2 10h2zm2 5.291A7.962 7.962 0 014 12H2c0 2.042.78 3.9 2.05 5.291l1.95-2zm9.658 2.336l1.736 2.989A7.978 7.978 0 0020 14h-2a5.978 5.978 0 01-2.342 4.627z"
              />
            </svg>
          ) : (
            <Button btnType="link" url="/">
              {t('returnHome')}
            </Button>
          )}
        </div>
      </div>
      <Waves
        data-aos="fade-up"
        data-aos-delay="300"
        data-aos-duration="500"
        data-aos-offset="0"
      />
    </div>
  );
};

export default SystemLocked;
