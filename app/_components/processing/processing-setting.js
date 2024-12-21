'use client';

import Tab from '@/app/_components/tab/tab';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import ProcessSettingTable from './process-setting-table';

const ProcessingSetting = ({ processingData, governorates }) => {
  const { t } = useTranslation(['translation']);
  const [tabData, setTabData] = useState();
  const [universities, setUniversities] = useState();

  useEffect(() => {
    if (!universities) {
      setUniversities(processingData.universities);
    }
    if (universities && governorates) {
      setTabData([
        {
          name: 'نظامي',
          certificate_type: 1,
          componant: (
            <ProcessSettingTable
              universities={universities}
              governorates={governorates}
            />
          )
        },
        {
          name: 'اجنبية',
          certificate_type: 3,
          componant: (
            <ProcessSettingTable
              universities={universities}
              governorates={governorates}
            />
          )
        },
        {
          name: 'معيدين',
          certificate_type: 2,
          componant: (
            <ProcessSettingTable
              universities={universities}
              governorates={governorates}
            />
          )
        },
        {
          name: 'داخلي',
          certificate_type: 4,
          componant: <div>test</div>
        }
      ]);
    }
  }, [processingData, governorates, universities]);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
        <span>
          <Image src="/userProfile.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('processingSettings')}</span>
      </div>
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        {tabData && <Tab tabs={tabData} />}
      </div>
    </div>
  );
};

export default ProcessingSetting;
