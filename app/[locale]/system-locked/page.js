'use client';

import Waves from '@/app/_components/animations/waves/waves';
import React from 'react';
import { useTranslation } from 'react-i18next';

const SystemLocked = () => {
  const { t } = useTranslation('translation');
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-primary-bgPage">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {t('systemLocked')}
        </h1>
        <p className="text-lg text-gray-600">{t('systemLockedMSG')}</p>
        <div className="mt-6">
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
