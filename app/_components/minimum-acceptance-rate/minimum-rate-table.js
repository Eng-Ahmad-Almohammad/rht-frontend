import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { GetProcessSettings } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';

const MinimumRateTable = ({ certificate_type }) => {
  const { t } = useTranslation(['translation']);
  const [universities, setUniversities] = useState(0);
  const [governorates, setGovernorates] = useState(0);
  const [loading, setLoading] = useState(false);

  const getUniversities = async () => {
    const response = await GetProcessSettings(certificate_type);
    if (response === null) {
      toast.error(t('somethingWentWring'));
      setLoading(false);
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
        setGovernorates(responseBody.governorate);
        setLoading(false);
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (!universities) {
      setLoading(true);
      getUniversities();
    }
  }, []);

  if (!universities || !governorates) {
    return <LoadingOverlay w={'160px'} h={'160px'} />;
  }

  return (
    <>
      {loading && <LoadingOverlay w="160px" h="160px" />}
      <div className="w-full border border-gray-300 ">
        <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300 sticky top-0 z-10">
          <li className="w-[24vw] text-center  border-r border-gray-300 break-words p-2">
            {t('majors')}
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
        </ul>
        {universities.map((universityKey, index) => {
          return (
            <ul key={`un-${index}`} className="flex border-b border-gray-300">
              {Object.keys(universityKey).map((cell, cellIndex) => {
                return (
                  cell !== 'major_id' &&
                  cell !== 'university_name' &&
                  cell !== 'totalseats' && (
                    <li
                      key={`cell-${cellIndex}`}
                      className={`${
                        cellIndex === 1 ? 'w-[24vw]' : 'flex-1'
                      } relative border-r border-gray-300 break-words p-2 flex items-center`}
                    >
                      {cellIndex === 1 ? (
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
                          value={universityKey[cell]}
                          key={`cell-${cellIndex}`}
                          className={`w-full h-full p-1 m-0 border-2 border-gray-300 no-arrows cursor-pointer ltr ${cellIndex === 15 ? ' cursor-not-allowed bg-secondary-gray border-gray-400' : ''} disabled:border-2 disabled:border-gray-400 disabled:cursor-not-allowed disabled:bg-secondary-gray`}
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

export default MinimumRateTable;
