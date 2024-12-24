'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

const TableHead = ({ columns }) => {
  const { i18n } = useTranslation(['translation']);

  const local = i18n.language;
  return (
    <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300 sticky top-0 z-10">
      <li className="w-[24vw] text-center  border-r border-gray-300 break-words p-2">
        التخصص
      </li>
      <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
        المقاعد الكلية
      </li>
      {columns.map((value, index) => {
        return (
          <React.Fragment key={`column-${index}`}>
            {value.code !== '72' &&
              value.code !== '99' &&
              value.code !== '0' &&
              value.code !== '81' &&
              value.code !== '91' &&
              value.code !== '73' &&
              value.code !== '71' &&
              value.code !== '15' && (
                <li className="flex-1 text-center border-r border-gray-300 break-words p-2">
                  {local === 'ar' ? value.name_ar : value.name_en}
                </li>
              )}
          </React.Fragment>
        );
      })}
      <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
        المجموع
      </li>
    </ul>
  );
};

const TableRow = ({ children, ...props }) => {
  return (
    <ul {...props} className="flex border-b border-gray-300">
      {children}
    </ul>
  );
};

const EditableTable = ({ children }) => {
  return <div className="w-full border border-gray-300 ">{children}</div>;
};

EditableTable.Head = TableHead;
EditableTable.Row = TableRow;

export default EditableTable;
