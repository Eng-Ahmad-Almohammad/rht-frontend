'use client';

import Tab from '@/app/_components/tab/tab';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import ProcessSettingTable from './process-setting-table';
import ProcessSettingInnerTable from './process-setting-inner-table';

const ProcessingSetting = () => {
  const { t } = useTranslation(['translation']);
  const [tabData, setTabData] = useState();
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setTabData([
      {
        name: t('regular'),
        certificate_type: 1,
        componant: (
          <ProcessSettingTable
            key={'regular'}
            certificate_type={1}
            setHasChanges={setHasChanges}
          />
        )
      },
      {
        name: t('foreign'),
        certificate_type: 3,
        componant: (
          <ProcessSettingTable
            key={'forign'}
            certificate_type={3}
            setHasChanges={setHasChanges}
          />
        )
      },
      {
        name: t('repeated'),
        certificate_type: 2,
        componant: (
          <ProcessSettingTable
            key={'TA'}
            certificate_type={2}
            setHasChanges={setHasChanges}
          />
        )
      },
      {
        name: t('internal'),
        certificate_type: 4,
        componant: (
          <ProcessSettingInnerTable
            key={'inner'}
            certificate_type={4}
            setHasChanges={setHasChanges}
          />
        )
      }
    ]);
  }, []);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
        <span>
          <Image src="/userProfile.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('processingSettings')}</span>
      </div>
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        {tabData && <Tab tabs={tabData} confirm={hasChanges} />}
      </div>
    </div>
  );
};

export default ProcessingSetting;
