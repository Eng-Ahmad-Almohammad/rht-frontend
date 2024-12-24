'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

const SimilarMajorsTable = ({ columns, rows }) => {
  const { t } = useTranslation(['translation']);

  const distractRow = row => {
    const universityName = row[0];
    const groups = row[1];
    const majors = row[2];

    return { universityName, groups, majors };
  };

  return (
    <div className="w-full border border-gray-300">
      {/* Render column headers */}
      <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300">
        {columns.map((value, index) => (
          <li
            key={`column-${index}`}
            className="flex-1 text-center font-bold p-2 border-r border-gray-300 content-center table-cells break-words text-[13px] max-w-[485px] min-w-[485px]"
          >
            {value}
          </li>
        ))}
      </ul>

      {/* Render rows */}
      {rows?.length > 0 ? (
        rows.map((row, rowIndex) => {
          const { universityName, groups, majors } = distractRow(row);
          const flatArrayLength = majors.flat().length;
          const unvMinHeight = Math.max(
            flatArrayLength * 42,
            groups.length * 42,
            42
          );

          return (
            <div key={`row-${rowIndex}`} className="flex flex-row">
              <ul
                key={`group-${rowIndex}`}
                className={
                  'flex border-b border-gray-300 hover:bg-secondary-hoverGray max-w-[485px] min-w-[485px]'
                }
              >
                <li
                  className="flex-1 text-center font-bold border-r border-gray-300 p-2 table-cells break-words"
                  style={{ minHeight: `${unvMinHeight}px` }}
                >
                  {universityName}
                </li>
              </ul>
              <ul
                key={`group-${rowIndex}`}
                className={
                  'flex border-b border-gray-300 hover:bg-secondary-hoverGray min-w-[485px] max-w-[485px] flex-col'
                }
              >
                {groups.map((group, groupIndex) => {
                  const groupMinHeight = Math.max(
                    majors[groupIndex].length * 42,
                    42
                  );
                  return (
                    <li
                      key={`group-${groupIndex}-${groupMinHeight}`}
                      className={`flex-1 text-center font-medium border-r border-b border-gray-300 p-2 table-cells break-words min-h-[${groupMinHeight}px] max-w-[485px]`}
                    >
                      {group}
                    </li>
                  );
                })}
              </ul>
              <ul className="min-w-[485px] max-w-[485px]">
                {majors.map((major, majorIndex) =>
                  major.map((m, i) => (
                    <li
                      key={`major-${rowIndex}-${i}-${majorIndex}`}
                      className="p-2 border-b border-gray-300 text-center min-h-[42px] max-w-[485px]"
                    >
                      {m}
                    </li>
                  ))
                )}
              </ul>
            </div>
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

export default SimilarMajorsTable;
