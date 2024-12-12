'use client';

import Tab from '@/app/_components/tab/tab';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import EditableTable from '@/app/_components/tables/editable-table';
import { useEffect, useState } from 'react';

const ProcessingSetting = ({ processingData }) => {
  const { t } = useTranslation(['translation']);
  const [data, setData] = useState();

  useEffect(() => {
    if (processingData) {
      setData([
        {
          name: 'نظامي',
          certificate_type: 1,
          componant: (
            <EditableTable>
              <EditableTable.Head columns={processingData} />
              <EditableTable.Row>
                <EditableTable.Row>test</EditableTable.Row>
                <EditableTable.Row>test</EditableTable.Row>
              </EditableTable.Row>
              {processingData?.map((item, index) => {
                <EditableTable.Row key={'row' + index}>test</EditableTable.Row>;
              })}
            </EditableTable>
          )
        },
        {
          name: 'اجنبية',
          certificate_type: 3
        },
        {
          name: 'معيدين',
          certificate_type: 2
        },
        {
          name: 'داخلي',
          certificate_type: 4
        }
      ]);
    }
  }, [processingData]);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
        <span>
          <Image src="/userProfile.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('processingSettings')}</span>
      </div>
      <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
        {data && <Tab tabs={data} />}
      </div>
    </div>
  );
};

export default ProcessingSetting;
