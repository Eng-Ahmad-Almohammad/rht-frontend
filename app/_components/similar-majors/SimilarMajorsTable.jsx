'use client';

import Link from 'next/link';
import React from 'react';
import { useTranslation } from 'react-i18next';

const SimilarMajorsTable = ({ columns, rows }) => {
  const { t } = useTranslation(['translation']);

  const distractRow = row => {
    const university = row[0];
    const groups = row[1];
    const majors = row[2];

    return { university, groups, majors };
  };

  return (
    <div className="w-full border border-gray-300">
      {/* Render column headers */}
      <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300">
        {columns.map((value, index) => (
          <li
            key={`column-${index}`}
            className="flex-1 text-center font-bold p-2 border-r border-gray-300 content-center table-cells break-words text-[13px] max-w-[31.90vw] min-w-[31.90vw]"
          >
            {value}
          </li>
        ))}
      </ul>

      {/* Render rows */}
      {rows?.length > 0 ? (
        rows.map((row, rowIndex) => {
          const { university, groups, majors } = distractRow(row);
          const flatArrayLength = majors.flat().length;
          const unvMinHeight = Math.max(
            flatArrayLength * 42,
            groups.length * 42,
            42
          );
          return (
            <div
              key={`row-${rowIndex}`}
              className="flex flex-row hover:bg-secondary-hoverGray"
            >
              <ul
                key={`group-university-${rowIndex}`}
                className={
                  'flex border border-b-0 last:border-b-0 border-gray-300  max-w-[31.90vw] min-w-[31.90vw]'
                }
              >
                <li
                  className="flex-1 content-center text-center font-bold  p-2 table-cells break-words"
                  style={{ minHeight: `${unvMinHeight}px` }}
                >
                  <Link
                    href={`/settings/similar-majors/groups/${university.id}`}
                    className="text-blue-600 hover:text-blue-800 focus:text-blue-800 font-medium transition-colors duration-200 underline hover:underline-offset-2 focus:underline-offset-2 focus:outline-none"
                  >
                    {university.name}
                  </Link>
                </li>
              </ul>
              <ul
                key={`group-${rowIndex}`}
                className={
                  'flex  border-gray-300 max-w-[31.90vw] min-w-[31.90vw] flex-col'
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
                      className="flex-1 content-center text-center font-medium border border-b-0 border-gray-300 p-2 table-cells break-words"
                      style={{ minHeight: `${groupMinHeight}px` }}
                    >
                      {group}
                    </li>
                  );
                })}
              </ul>
              <ul className="max-w-[31.90vw] min-w-[31.90vw]  last:border-b-0">
                {majors.map((major, majorIndex) =>
                  major.map((m, i) => (
                    <li
                      key={`major-${rowIndex}-${i}-${majorIndex}`}
                      className="p-2 content-center border border-b-0 border-gray-300 text-center min-h-[42px]"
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
