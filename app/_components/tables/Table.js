'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

const ListTable = ({ columns, rows }) => {
  const { t } = useTranslation(['translation']);
  return (
    <div className="w-full border border-gray-300">
      <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300">
        {columns.map((value, index) => {
          // Check if it's the action column
          const isActionColumn = index === columns.length - 1;
          return (
            <li
              key={`column-${index}`}
              className={`${
                isActionColumn ? 'flex-1' : 'flex-1'
              } text-center font-bold p-2 border-r border-gray-300 content-center table-cells break-words text-[13px]`}
            >
              {value}
            </li>
          );
        })}
      </ul>

      {rows?.length > 0 ? (
        rows?.map((row, rowIndex) => {
          const rowClass = rowIndex % 2 === 1 ? 'bg-secondary-gridColor' : '';

          return (
            <ul
              key={`row-${rowIndex}`}
              className={`flex border-b border-gray-300 hover:bg-secondary-hoverGray min-h-[42px] ${rowClass}`}
            >
              {Object.keys(row).map((key, cellIndex) => {
                const cell = row[key];
                // Check if it's the action column
                const isActionColumn =
                  cellIndex === Object.keys(row).length - 1;

                return (
                  <li
                    key={`cell-${rowIndex}-${cellIndex}-${key}`}
                    className={`${
                      isActionColumn ? 'flex-1' : 'flex-1'
                    } text-center  border-r border-gray-300  table-cells break-words `}
                  >
                    <ul className="h-full px-[5px] content-center">
                      {typeof cell === 'object' && cell !== null ? (
                        Object.keys(cell).map((key1, cellIndex) => {
                          const cell1 = cell[key1];

                          return (
                            // eslint-disable-next-line no-unused-expressions
                            typeof cell1 === 'object' && cell1 !== null ? (
                              <ul className="h-full px-[5px] content-center">
                                {Object.keys(cell1).map((key2, cellIndex1) => {
                                  return (
                                    <li
                                      key={`cell-${rowIndex}-${cellIndex}-${cellIndex1}`}
                                      className={`${
                                        isActionColumn ? 'flex-1' : 'flex-1'
                                      } text-center p-2 border-gray-300  table-cells break-words`}
                                    >
                                      {cell1[key2]}
                                    </li>
                                  );
                                })}
                              </ul>
                            ) : (
                              <li
                                key={`cell-${rowIndex}-${cellIndex}`}
                                className={`${
                                  isActionColumn ? 'flex-1' : 'flex-1'
                                } text-center p-2 border-gray-300  table-cells break-words`}
                              >
                                {cell1}
                              </li>
                            )
                          );
                        })
                      ) : (
                        <div className="content-center h-full">{cell}</div>
                      )}
                    </ul>
                  </li>
                );
              })}
            </ul>
          );
        })
      ) : (
        <div className="flex justify-center items-center h-32 text-secondary-darkGold font-medium">
          {t('noData')}
        </div>
      )}
    </div>
  );
};

export default ListTable;
