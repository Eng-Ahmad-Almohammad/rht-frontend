import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';

const ProcessSettingTable = ({ universities, governorates }) => {
  const { t, i18n } = useTranslation(['translation']);
  const [totalSeats, setTotalSeats] = useState();
  const [totalRate, setTotalRate] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const typingTimeout = useRef(null);

  const local = i18n.language;

  const handleChange = (e, un, index, field) => {
    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current);
    }
    let totalSeatsTemp = 0;
    const major = universities[un][index];
    universities[un][index][field] = Math.max(
      0,
      Math.min(Number(e.target.value), 1000)
    );
    typingTimeout.current = setTimeout(() => {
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
      setRefresh(previous => !previous);
    }, 500);
    setRefresh(previous => !previous);
  };

  const handleSeatsChange = (e, un, index, gover) => {
    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current);
    }
    let totalSeatsTemp = 0;
    const rate = governorates.map(value => {
      if (value.id in universities[un][index]) {
        return value;
      }
      return null;
    });
    universities[un][index][gover] = Math.max(
      0,
      Math.min(Math.floor(Number(e.target.value)), 1000)
    );
    typingTimeout.current = setTimeout(() => {
      if (rate) {
        rate.map(value => {
          if (value?.rate) {
            universities[un][index][value.id] = Math.max(
              0,
              Math.min(
                Math.floor(
                  (universities[un][index][gover] * value?.rate) / 100
                ),
                1000
              )
            );
            totalSeatsTemp += universities[un][index][value.id];
          }
        });
      }
      totalSeats[index] = totalSeatsTemp;
      setRefresh(previous => !previous);
    }, 500);
    setRefresh(previous => !previous);
  };

  const handleRateChange = (e, index) => {
    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current);
    }
    governorates[index]['rate'] = Number(e.target.value);
    if (Number(e.target.value) < 0) {
      governorates[index]['rate'] = 0;
    }
    if (Number(e.target.value) > 100) {
      governorates[index]['rate'] = 100;
    }
    let totalSeatsTemp = 0;
    let totalRateTemp = 0;
    typingTimeout.current = setTimeout(() => {
      governorates.map(item => {
        if (item.rate) {
          totalRateTemp += item.rate;
        }
      });
      setTotalRate(totalRateTemp);
      Object.keys(universities).map(university => {
        universities[university].map((item, itemIndex) => {
          if (item['totalseats']) {
            item[governorates[index].id] = Math.floor(
              (governorates[index]['rate'] * item['totalseats']) / 100
            );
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
    }, 500);
    setRefresh(!refresh);
  };

  useEffect(() => {
    if (!totalSeats) {
      setTotalSeats([]);
    }
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [refresh, universities]);

  if (!universities || !governorates || !totalSeats) {
    return <LoadingOverlay w={160} h={160} />;
  }

  return (
    <div className="w-full border border-gray-300 ">
      <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300 sticky top-0 z-10">
        <li className="w-[24vw] text-center  border-r border-gray-300 break-words p-2">
          {t('majors')}
        </li>
        <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
          {t('totalSeats')}
        </li>
        {governorates.map((value, index) => {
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
          {t('total')}
        </li>
      </ul>
      <ul
        className={`flex border-b border-gray-300 sticky top-16 z-10 transition-colors duration-300 ${
          isScrolled ? 'bg-gray-200' : 'bg-transparent'
        }`}
      >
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
                      min="0"
                      max="100"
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
        <li className="flex-1 text-center relative border-r border-gray-300 break-words p-2 flex justify-center content-center">
          <span
            className={`absolute right-3 top-3 ${totalRate > 100 ? 'text-red-600' : totalRate === 100 ? 'text-green-600' : ''}`}
          >
            %
          </span>
          <input
            disabled
            type="number"
            value={totalRate || 0}
            className={`w-full h-full p-1 m-0 border-2 border-gray-300 no-arrows cursor-not-allowed bg-secondary-gray text-left ${totalRate > 100 ? 'text-red-600' : totalRate === 100 ? 'text-green-600' : ''}`}
          />
        </li>
      </ul>
      {Object.keys(universities).map((universityKey, index) => {
        const universityData = universities[universityKey];

        return (
          <ul key={`un-${index}`} className="flex border-b border-gray-300">
            <ul className="flex flex-col flex-1">
              {universityData.map((cell, cellIndex) => {
                if (!totalSeats[cellIndex] && totalSeats[cellIndex] !== 0) {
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
                                min="0"
                                max="1000"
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
                                min="0"
                                max="1000"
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
          </ul>
        );
      })}
      <div className="bg-[#6d6d6dad] sticky bottom-0 z-10 flex justify-end">
        <Button btnType="button">{t('save')}</Button>
      </div>
    </div>
  );
};

export default ProcessSettingTable;
