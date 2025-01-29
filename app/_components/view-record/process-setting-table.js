import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { exportProcessSettingToExecl, GetProcessSettings } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import Button from '@/app/_components/button';

// eslint-disable-next-line no-unused-vars
const ProcessSettingTable = ({ certificate_type, year }) => {
  const { t, i18n } = useTranslation(['translation']);
  const [totalSeats, setTotalSeats] = useState();
  const [totalSeatsSum, setTotalSeatsSum] = useState(0);
  const [calculatedTotalSeatsSum, setCalculatedTotalSeatsSum] = useState(0);
  const [totalRate, setTotalRate] = useState(0);
  const [universities, setUniversities] = useState(0);
  const [governorates, setGovernorates] = useState(0);
  const [governorateTotal, setGovernorateTotal] = useState({});
  const [governoratesRate, setGovernoratesRate] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const typingTimeout = useRef(null);
  const calculating = useRef(false);
  const [highlightedIndex, setHighlightedIndex] = useState(null);

  const handleWheel = event => {
    event.preventDefault();
  };

  const calculateSeats = async universities => {
    let totalSeatsTemp = 0;
    const governorateTotalTemp = {};
    const totalSeatsArray = [];
    await Promise.all(
      universities.map(major => {
        Object.keys(major).map(key => {
          if (
            key !== 'totalseats' &&
            key !== 'major_id' &&
            key !== 'major_name_ar' &&
            key !== 'university_name' &&
            key !== 'major_code'
          ) {
            totalSeatsTemp += major[key];
            if (governorateTotalTemp[key]) {
              governorateTotalTemp[key] += major[key];
            } else {
              governorateTotalTemp[key] = major[key];
            }
          }
        });
        totalSeatsArray.push(totalSeatsTemp);
        totalSeatsTemp = 0;
      })
    );
    setTotalSeats(totalSeatsArray);
    setGovernorateTotal(governorateTotalTemp);
    setLoading(false);
    return totalSeatsArray;
  };

  const calculateRate = async governorates => {
    let totalRateTemp = 0;
    await Promise.all(
      governorates.map(item => {
        if (item.rate) {
          totalRateTemp += item.rate;
        }
      })
    );
    setTotalRate(totalRateTemp);
  };

  const calculateTotalSeats = async (
    universities,
    totalSeatsArray,
    governorate
  ) => {
    let totalSeatsTemp = 0;
    let calculatedTotalSeatsTemp = 0;
    const governorateTotalTemp = {};
    const governorateRateTemp = {};
    await Promise.all([
      universities.map((major, index) => {
        Object.keys(major).map(key => {
          if (
            key !== 'totalseats' &&
            key !== 'major_id' &&
            key !== 'major_name_ar' &&
            key !== 'university_name' &&
            key !== 'major_code'
          ) {
            if (governorateTotalTemp[key]) {
              governorateTotalTemp[key] += major[key];
            } else {
              governorateTotalTemp[key] = major[key];
            }
          }
        });
        totalSeatsTemp += major.totalseats;
        calculatedTotalSeatsTemp += totalSeatsArray[index];
        index += 1;
      }),
      governorate.map(item => {
        governorateRateTemp[item.id] = (item.rate * totalSeatsTemp) / 100;
      })
    ]);
    setGovernorateTotal(governorateTotalTemp);
    setTotalSeatsSum(totalSeatsTemp);
    setCalculatedTotalSeatsSum(calculatedTotalSeatsTemp);
    setGovernoratesRate(governorateRateTemp);
  };

  const getUniversities = async () => {
    const response = await GetProcessSettings(certificate_type, year);
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        signOut();
        return;
      }
      if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else if (status === 200) {
        const totalSeatsArray = await calculateSeats(responseBody.universities);
        await calculateRate(responseBody.governorate);
        setUniversities(responseBody.universities);
        setGovernorates(responseBody.governorate);
        await calculateTotalSeats(
          responseBody.universities,
          totalSeatsArray,
          responseBody.governorate
        );
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };

  const handleSearch = e => {
    if (highlightedIndex || highlightedIndex === 0) {
      const ElementTemp = document.querySelector(
        `[tabindex="${highlightedIndex}"]`
      );
      ElementTemp.classList.remove('bg-amber-300');
    }
    clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      universities.map((item, index) => {
        if (item.major_code === e.target.value) {
          const inputElement = document.querySelector(`[tabindex="${index}"]`);
          if (inputElement) {
            inputElement.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
            });
            inputElement.classList.add('bg-amber-300');
            setHighlightedIndex(index);
          }
        }
      });
    }, 500);
  };

  useEffect(() => {
    setError(false);
    if (!totalSeats) {
      setTotalSeats([]);
    }

    if (!universities) {
      getUniversities();
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!universities || !governorates || !totalSeats) {
    return <LoadingOverlay w={'160px'} h={'160px'} />;
  }

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Process settings.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      resolve();
    });
  };

  const handleExportExcel = async () => {
    const response = await exportProcessSettingToExecl(i18n.language, year);
    if (response.status === 401) {
      signOut();
      return;
    } else if (response.status === 200) {
      await createBlob(response.blob);
      setLoading(false);
    } else {
      setLoading(false);
      toast.error(t('contactAdmin'));
    }
  };
  return (
    <>
      {loading && <LoadingOverlay w="160px" h="160px" />}
      <div className="my-2 sticky top-0 z-10 grid grid-cols-12 gap-4">
        <input
          type="search"
          placeholder={t('majorCode')}
          className="border border-primary-darkGreen rounded-md p-2 w-full h-[42px] self-center col-start-1 col-span-10"
          onChange={e => {
            handleSearch(e);
          }}
        />
        <Button
          onClick={() => {
            setLoading(true);
            handleExportExcel();
          }}
          className={'col-start-11 col-span-2 h-[42px]'}
        >
          {t('exportToExcel')}
        </Button>
      </div>
      <div className="w-full border border-gray-300">
        <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300 sticky top-10 z-10">
          <li className="w-[24vw] text-center  border-r border-gray-300 break-words p-2">
            {t('majors')}
          </li>
          <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
            {t('totalSeats')}
          </li>
          {governorates.map((value, index) => {
            return (
              <React.Fragment key={`column-${index}`}>
                <li className="flex-1 text-center border-r border-gray-300 break-words p-2">
                  {value.name}
                </li>
              </React.Fragment>
            );
          })}
          <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
            {t('totalSeatsSum')}
          </li>
        </ul>
        <ul
          className={`flex border-b border-gray-300 sticky top-24 z-10 transition-colors duration-300 ${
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
                <li className="flex-1 text-center relative border-r border-gray-300 break-words p-2 flex justify-center content-center">
                  <span className="absolute right-0 top-0 text-[9px]">%</span>
                  <input
                    dir="ltr"
                    min="0"
                    max="100"
                    disabled
                    onWheel={handleWheel}
                    onFocus={e => e.target.select()}
                    type="number"
                    value={governorates[index]?.rate || 0}
                    key={`rate-${index}`}
                    className="w-full h-full p-1 m-0 border-2 border-gray-300 text-left disabled:cursor-not-allowed disabled:bg-secondary-gray disabled:border-gray-400"
                  />
                </li>
              </React.Fragment>
            );
          })}
          <li className="flex-1 text-center relative border-r border-gray-300 break-words p-2 flex justify-center content-center">
            <span
              className={`absolute right-3 top-3 ${totalRate !== 100 && totalRate !== 0 ? 'text-red-600' : totalRate === 100 ? 'text-green-600' : ''}`}
            >
              %
            </span>
            <input
              dir="ltr"
              disabled
              type="number"
              value={totalRate || 0}
              className={`w-full h-full p-1 m-0 border-2 border-gray-400 no-arrows cursor-not-allowed bg-secondary-gray text-left ${error ? 'border-2 border-red-400' : ''} ${totalRate !== 100 && totalRate !== 0 ? 'text-red-600' : totalRate === 100 ? 'text-green-600' : ''}`}
            />
          </li>
        </ul>
        {universities.map((universityKey, index) => {
          if (!totalSeats[index] && totalSeats[index] !== 0) {
            totalSeats.push(0);
          }
          return (
            <ul
              tabIndex={index}
              key={`un-${index}`}
              className={`flex border-b border-gray-300 ${totalSeats[index] !== universityKey.totalseats && !calculating.current ? 'bg-red-300' : ''}`}
            >
              {Object.keys(universityKey).map((cell, cellIndex) => {
                return (
                  cell !== 'major_id' &&
                  cell !== 'university_name' &&
                  cell !== 'major_code' && (
                    <li
                      key={`cell-${cellIndex}`}
                      className={`${
                        cellIndex === 2 ? 'w-[24vw]' : 'flex-1'
                      } relative border-r border-gray-300 break-words p-2 flex items-center`}
                    >
                      {cellIndex === 2 ? (
                        <ul>
                          <li className="cursor-pointer">
                            {universityKey['university_name']} :{' '}
                            {universityKey[cell]}
                          </li>
                        </ul>
                      ) : cellIndex === 3 ? (
                        <input
                          disabled
                          dir="ltr"
                          min="0"
                          max="1000"
                          type="number"
                          onWheel={handleWheel}
                          onFocus={e => e.target.select()}
                          value={universityKey[cell]}
                          key={`cell-${cellIndex}`}
                          className="w-full h-full p-1 m-0 border-2 border-gray-300 no-arrows cursor-pointer disabled:border-2 disabled:border-gray-400 disabled:cursor-not-allowed disabled:bg-secondary-gray"
                        />
                      ) : (
                        <input
                          dir="ltr"
                          min="0"
                          max="1000"
                          type="number"
                          onWheel={handleWheel}
                          disabled
                          onFocus={e => e.target.select()}
                          value={universityKey[cell]}
                          key={`cell-${cellIndex}`}
                          className={`w-full h-full p-1 m-0 border-2 border-gray-300 no-arrows cursor-pointer ltr ${cellIndex === 16 ? ' cursor-not-allowed bg-secondary-gray border-gray-400' : ''} disabled:border-2 disabled:border-gray-400 disabled:cursor-not-allowed disabled:bg-secondary-gray`}
                        />
                      )}
                    </li>
                  )
                );
              })}
              <li className="flex-1 relative border-r border-gray-300 break-words p-2 flex items-center">
                <input
                  dir="ltr"
                  disabled
                  type="number"
                  value={totalSeats[index] || 0}
                  className="w-full h-full p-1 m-0 border-2 border-gray-400 no-arrows cursor-not-allowed bg-secondary-gray"
                />
              </li>
            </ul>
          );
        })}
        <ul className="flex border-b border-gray-300">
          <li className="w-[24vw] relative border-r border-gray-300 break-words p-2 flex items-center">
            {t('totalEnteredSeats')}
          </li>
          <li className="flex-1 relative border-r border-gray-300 break-words p-2 flex items-center">
            <input
              dir="ltr"
              disabled
              type="number"
              value={totalSeatsSum || 0}
              className={`w-full h-full p-1 m-0 border-2 border-gray-400 no-arrows cursor-not-allowed bg-secondary-gray ${error ? 'border-2 border-red-400' : ''}  ${totalSeatsSum !== calculatedTotalSeatsSum ? 'text-red-600' : totalSeatsSum === calculatedTotalSeatsSum ? 'text-green-600' : ''}`}
            />
          </li>
          {Object.keys(governorateTotal).map((value, index) => {
            return (
              <React.Fragment key={`total-${index}`}>
                <li className="flex-1 text-center relative border-r border-gray-300 break-words p-2 flex justify-center content-center">
                  <input
                    dir="ltr"
                    min="0"
                    max="100"
                    disabled
                    onWheel={handleWheel}
                    type="number"
                    value={governorateTotal[value] || 0}
                    className="w-full h-full p-1 m-0 border-2 border-gray-300 text-left disabled:cursor-not-allowed disabled:bg-secondary-gray disabled:border-gray-400"
                  />
                </li>
              </React.Fragment>
            );
          })}
          <li className="flex-1 relative border-r border-gray-300 break-words p-2 flex items-center">
            <input
              dir="ltr"
              disabled
              type="number"
              value={calculatedTotalSeatsSum || 0}
              className={`w-full h-full p-1 m-0 border-2 border-gray-400 no-arrows cursor-not-allowed bg-secondary-gray ${error ? 'border-2 border-red-400' : ''} ${totalSeatsSum !== calculatedTotalSeatsSum ? 'text-red-600' : totalSeatsSum === calculatedTotalSeatsSum ? 'text-green-600' : ''}`}
            />
          </li>
        </ul>
        <ul className="flex border-b border-gray-300">
          <li className="w-[24vw] relative border-r border-gray-300 break-words p-2 flex items-center">
            {t('totalEnteredSeatsGovernorate')}
          </li>
          <li className="flex-1 relative border-r border-gray-300 break-words p-2 flex items-center" />
          {Object.keys(governoratesRate).map((value, index) => {
            return (
              <React.Fragment key={`total-${index}`}>
                <li className="flex-1 text-center relative border-r border-gray-300 break-words p-2 flex justify-center content-center">
                  <input
                    dir="ltr"
                    min="0"
                    max="100"
                    disabled
                    onWheel={handleWheel}
                    type="number"
                    value={governoratesRate[value]?.toFixed(2) || 0}
                    className="w-full h-full p-1 m-0 border-2 border-gray-300 text-left disabled:cursor-not-allowed disabled:bg-secondary-gray disabled:border-gray-400"
                  />
                </li>
              </React.Fragment>
            );
          })}
          <li className="flex-1 relative border-r border-gray-300 break-words p-2 flex items-center" />
        </ul>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default ProcessSettingTable;
