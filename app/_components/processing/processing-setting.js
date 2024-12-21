'use client';

import Tab from '@/app/_components/tab/tab';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import EditableTable from '@/app/_components/tables/editable-table';
import React, { useEffect, useState } from 'react';

const ProcessingSetting = ({ processingData, governorates }) => {
  const { t } = useTranslation(['translation']);
  const [tabData, setTabData] = useState();
  const [universities, setUniversities] = useState();
  const [totalSeats, setTotalSeats] = useState();
  const [refresh, setRefresh] = useState(false);

  const handleChange = (e, un, index, field) => {
    const temp = universities;
    let totalSeatsTemp = 0;
    const major = temp[un][index];
    temp[un][index][field] = Number(e.target.value);
    Object.keys(major).map(key => {
      if (
        key !== 'totalseats' &&
        key !== 'major_id' &&
        key !== 'major_name_ar'
      ) {
        totalSeatsTemp += major[key];
      }
    });
    totalSeats[index] = totalSeatsTemp;
    totalSeatsTemp = 0;
    setUniversities(temp);
    setRefresh(!refresh);
  };

  const handleSeatsChange = (e, un, index, gover) => {
    const temp = universities;
    let totalSeatsTemp = 0;
    const rate = governorates.map(value => {
      if (value.id in temp[un][index]) {
        return value;
      }
      return null;
    });
    temp[un][index][gover] = Number(e.target.value);
    if (rate) {
      rate.map(value => {
        if (value?.rate) {
          temp[un][index][value.id] =
            (temp[un][index][gover] * value?.rate) / 100;
          totalSeatsTemp += temp[un][index][value.id];
        }
      });
    }
    totalSeats[index] = totalSeatsTemp;
    setUniversities(temp);
    setRefresh(!refresh);
  };

  const handleRateChange = (e, index) => {
    governorates[index]['rate'] = Number(e.target.value);
    let totalSeatsTemp = 0;
    Object.keys(universities).map(university => {
      universities[university].map((item, itemIndex) => {
        if (item['totalseats']) {
          item[governorates[index].id] =
            (governorates[index]['rate'] * item['totalseats']) / 100;
          Object.keys(item).map(key => {
            if (
              key !== 'totalseats' &&
              key !== 'major_id' &&
              key !== 'major_name_ar'
            ) {
              totalSeatsTemp += item[key];
            }
          });
          totalSeats[itemIndex] = totalSeatsTemp;
          totalSeatsTemp = 0;
        }
      });
    });
    setRefresh(!refresh);
  };

  useEffect(() => {
    if (!universities) {
      setUniversities(processingData.universities);
      setTotalSeats([]);
    }
    if (universities && governorates) {
      setTabData([
        {
          name: 'نظامي',
          certificate_type: 1,
          componant: (
            <EditableTable>
              <EditableTable.Head columns={governorates} />
              <EditableTable.Row>
                <li className="w-[24vw] text-center  border-r border-gray-300 break-words p-2">
                  {t('governorateRate')}
                </li>
                <li className="flex-1 text-center  border-r border-gray-300 break-words p-2" />
                {governorates.map((value, index) => {
                  return (
                    <React.Fragment key={`rate-${index}`}>
                      {value.code !== '72' &&
                        value.code !== '99' &&
                        value.code !== '0' &&
                        value.code !== '81' &&
                        value.code !== '91' &&
                        value.code !== '73' &&
                        value.code !== '71' &&
                        value.code !== '15' && (
                          <li className="flex-1 text-center relative border-r border-gray-300 break-words p-2 flex justify-center content-center">
                            <span className="absolute right-3 top-3">%</span>
                            <input
                              onChange={e => {
                                handleRateChange(e, index);
                              }}
                              type="number"
                              value={governorates[index]?.rate || 0}
                              key={`rate-${index}`}
                              className="w-full h-full p-1 m-0 border-2 border-gray-300 no-arrows cursor-pointer text-left"
                            />
                          </li>
                        )}
                    </React.Fragment>
                  );
                })}
                <li className="flex-1 text-center  border-r border-gray-300 break-words p-2" />
              </EditableTable.Row>
              {Object.keys(universities).map((universityKey, index) => {
                const universityData = universities[universityKey];

                return (
                  <EditableTable.Row key={`un-${index}`}>
                    {/* <li className="w-[4vw] text-center relative border-r border-gray-300 break-words p-2 flex justify-center items-center">
                        {universityKey}
                      </li> */}
                    <ul className="flex flex-col flex-1">
                      {universityData.map((cell, cellIndex) => {
                        if (
                          !totalSeats[cellIndex] &&
                          totalSeats[cellIndex] !== 0
                        ) {
                          totalSeats.push(0);
                        }
                        return (
                          <ul
                            key={`row-${index}-${cellIndex}`}
                            className="flex border-b"
                          >
                            {Object.keys(cell).map((cell2, cellIndex2) => {
                              return (
                                cell2 !== 'major_id' && (
                                  <li
                                    key={`cell-${cellIndex2}`}
                                    className={`${
                                      cellIndex2 === 1 ? 'w-[24vw]' : 'flex-1'
                                    } relative border-r border-gray-300 break-words p-2 flex items-center`}
                                  >
                                    {cellIndex2 === 1 ? (
                                      `${universityKey} : ${cell[cell2]}`
                                    ) : cellIndex2 === 2 ? (
                                      <input
                                        type="number"
                                        onChange={e => {
                                          handleSeatsChange(
                                            e,
                                            universityKey,
                                            cellIndex,
                                            cell2
                                          );
                                        }}
                                        value={cell[cell2]}
                                        key={`cell-${cellIndex2}`}
                                        className="w-full h-full p-1 m-0 border-2 border-gray-300 no-arrows cursor-pointer"
                                      />
                                    ) : (
                                      <input
                                        type="number"
                                        onChange={e => {
                                          handleChange(
                                            e,
                                            universityKey,
                                            cellIndex,
                                            cell2
                                          );
                                        }}
                                        value={cell[cell2]}
                                        key={`cell-${cellIndex2}`}
                                        className="w-full h-full p-1 m-0 border-2 border-gray-300 no-arrows cursor-pointer"
                                      />
                                    )}
                                  </li>
                                )
                              );
                            })}
                            <li className="flex-1 relative border-r border-gray-300 break-words p-2 flex items-center">
                              <input
                                type="number"
                                value={totalSeats[cellIndex] || 0}
                                disabled
                                className="w-full h-full p-1 m-0 border-2 border-gray-400 no-arrows cursor-not-allowed bg-secondary-gray"
                              />
                            </li>
                          </ul>
                        );
                      })}
                    </ul>
                  </EditableTable.Row>
                );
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
  }, [processingData, governorates, refresh, universities]);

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
