import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { exportProcessSettingToExecl, GetProcessSettings } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import Button from '@/app/_components/button';

const ProcessSettingTable = ({ certificate_type, year }) => {
  const { t, i18n } = useTranslation(['translation']);
  const [universities, setUniversities] = useState(0);
  const [loading, setLoading] = useState(true);

  const [highlightedIndex, setHighlightedIndex] = useState(null);
  const typingTimeout = useRef(null);

  const handleWheel = event => {
    event.preventDefault();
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
        setLoading(false);
      } else if (status === 200) {
        setUniversities(responseBody.universities);
        setLoading(false);
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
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
    if (!universities) {
      getUniversities();
    }
  }, []);

  if (!universities) {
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
      <div className="w-full border border-gray-300 ">
        <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300 sticky top-10 z-10">
          <li className="w-[50%] text-center  border-r border-gray-300 break-words p-2">
            {t('majors')}
          </li>
          <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
            {t('totalSeats')}
          </li>
        </ul>
        {universities.map((universityKey, index) => {
          return (
            <ul
              tabIndex={index}
              key={`un-${index}`}
              className="flex border-b border-gray-300"
            >
              {Object.keys(universityKey).map((cell, cellIndex) => {
                return (
                  cell !== 'major_id' &&
                  cell !== 'university_name' &&
                  cell !== 'major_code' &&
                  (cellIndex === 2 || cellIndex === 3) && (
                    <li
                      key={`cell-${cellIndex}`}
                      className={`${
                        cellIndex === 2 ? 'w-[50%]' : 'flex-1'
                      } relative border-r border-gray-300 break-words p-2 flex items-center`}
                    >
                      {cellIndex === 2 ? (
                        <ul>
                          <li>
                            {universityKey['university_name']} :{' '}
                            {universityKey[cell]}
                          </li>
                        </ul>
                      ) : (
                        <input
                          dir="ltr"
                          min="0"
                          max="1000"
                          type="number"
                          disabled
                          onWheel={handleWheel}
                          onFocus={e => e.target.select()}
                          defaultValue={universityKey[cell]}
                          key={`cell-${cellIndex}`}
                          className="w-full h-full p-1 m-0 border-2 border-gray-300 no-arrows cursor-pointer"
                        />
                      )}
                    </li>
                  )
                );
              })}
            </ul>
          );
        })}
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
