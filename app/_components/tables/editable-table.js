'use client';

import React from 'react';

const TableHead = ({ columns }) => {
  const governorates =
    columns[0]?.majors[0]?.process_settings[0]?.process_governorates.map(
      gov => gov.governorate
    ) || [];
  return (
    <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300 min-w-fit whitespace-nowrap">
      <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
        الجامعة
      </li>
      <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
        التخصص
      </li>
      <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
        المقاعد الكلية
      </li>
      {governorates.map((value, index) => {
        return (
          <li
            key={`column-${index}`}
            className="flex-1 text-center  border-r border-gray-300 break-words p-2"
          >
            {value.name_ar}
          </li>
        );
      })}
    </ul>
  );
};

const TableRowHead = ({ children }) => {
  return (
    <li className="flex border-b border-gray-300 hover:bg-secondary-hoverGray items-stretch">
      {children}
    </li>
  );
};

const TableRow = ({ ...props }) => {
  return (
    <ul
      {...props}
      className="flex border-b border-gray-300 hover:bg-secondary-hoverGray items-stretch"
    >
      <TableRowHead>UN</TableRowHead>
      <li className="flex-1 text-center  border-r border-gray-300  table-cells break-words">
        <ul>
          <li>test</li>
        </ul>
        <ul>
          <li>test</li>
        </ul>
      </li>
    </ul>
  );
};

const EditableTable = ({ children }) => {
  return (
    <div className="w-full border border-gray-300 overflow-x-scroll">
      {children}
    </div>
  );
};

EditableTable.Head = TableHead;
EditableTable.Row = TableRow;

export default EditableTable;
