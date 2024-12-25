'use client';

import Button from '@/app/_components/button';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';

const Unauthorized = () => {
  const { t } = useTranslation('translation');

  return (
    <div className="h-[100vh] content-center text-center bg-gray-200">
      <div>
        <Image
          src="/unauthorized.webp"
          alt="Unauthorized"
          width={400}
          height={394}
          className="m-auto"
        />
        <h2 className="m-2 text-lg font-semibold">{t('unauthorizedAccess')}</h2>
        <p>{t('unauthorizedAccessMSG')}</p>
      </div>
      <div className="relative">
        <Button btnType="link" url="/">
          {t('returnHome')}
        </Button>
      </div>
    </div>
  );
};

export default Unauthorized;
