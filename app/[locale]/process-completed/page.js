'use client';

import Waves from '@/app/_components/animations/waves/waves';
import React from 'react';
import { useTranslation } from 'react-i18next';

const ProcessCompleted = () => {
  const { t } = useTranslation('translation');
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-primary-bgPage">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {t('processCompletedLock')}
        </h1>
        <p className="text-lg text-gray-600">{t('processCompletedLockMSG')}</p>
        <div className="mt-6">
          {/* Animated Checkmark */}
          <div className="flex items-center justify-center h-20 w-20 bg-green-200 rounded-full mx-auto">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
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

export default ProcessCompleted;
