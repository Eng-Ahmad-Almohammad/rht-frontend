import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';
import {
  GetMajorDetails,
  GetProcessSettings,
  UpdateProcessSettings
} from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import useNavigationWarning from './useNavigationWarning';
import { signOut } from 'next-auth/react';
import ProcessSettingMajor from './process-setting-major';

const ProcessSettingTable = ({ certificate_type, setHasChanges }) => {
  const { t } = useTranslation(['translation']);
  const [totalSeatsSum, setTotalSeatsSum] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [universities, setUniversities] = useState(0);
  const [governorates, setGovernorates] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(false);
  const [majorDetails, setMajorDetails] = useState(false);
  const [hasLocalChanges, setHasLocalChanges] = useState(false);
  const typingTimeout = useRef(null);

  useNavigationWarning(hasLocalChanges);

  const handleWheel = event => {
    event.preventDefault();
  };

  const showMajorDetails = async major_id => {
    setLoading(previous => !previous);
    const majorDetails = await GetMajorDetails(major_id);
    setMajorDetails(majorDetails.responseBody);
    setLoading(previous => !previous);
    setOpenModal(true);
  };

  const calculateTotalSeats = async universities => {
    let totalSeatsTemp = 0;
    await Promise.all(
      universities.map(major => {
        totalSeatsTemp += major.totalseats;
      })
    );
    setTotalSeatsSum(totalSeatsTemp);
  };

  const getUniversities = async () => {
    const response = await GetProcessSettings(certificate_type);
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
        setUniversities(responseBody.universities);
        setGovernorates(responseBody.governorate);
        await calculateTotalSeats(responseBody.universities);
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };

  const handleSeatsChange = (e, index, gover) => {
    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current);
    }
    universities[index][gover] = Math.max(
      0,
      Math.min(Math.floor(Number(e.target.value)), 1000)
    );
    typingTimeout.current = setTimeout(() => {
      calculateTotalSeats(universities);
      setHasLocalChanges(true);
      setHasChanges(true);
      setRefresh(previous => !previous);
    }, 350);
    setRefresh(previous => !previous);
  };

  const handleSave = async () => {
    if (hasLocalChanges) {
      setLoading(true);
      const data = {
        universities: universities,
        governorate: governorates
      };
      const response = await UpdateProcessSettings(data, certificate_type);
      if (response === null) {
        setLoading(false);
        return toast.error(t('somethingWentWring'));
      } else {
        setLoading(false);
        setHasLocalChanges(false);
        setHasChanges(false);
        return toast.success(t('settingsHaveBeenSavedSuccessfully'));
      }
    }
    return toast.success(t('noChanges'));
  };

  useEffect(() => {
    if (!universities) {
      getUniversities();
    }
  }, [refresh]);

  if (!universities) {
    return <LoadingOverlay w={'160px'} h={'160px'} />;
  }

  return (
    <>
      {loading && <LoadingOverlay w="160px" h="160px" />}
      <div className="w-full border border-gray-300 ">
        <ProcessSettingMajor
          setOpenModal={setOpenModal}
          openModal={openModal}
          data={majorDetails}
        />
        <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300 sticky top-0 z-10">
          <li className="w-[50%] text-center  border-r border-gray-300 break-words p-2">
            {t('majors')}
          </li>
          <li className="flex-1 text-center  border-r border-gray-300 break-words p-2">
            {t('totalSeats')}
          </li>
        </ul>
        {universities.map((universityKey, index) => {
          return (
            <ul key={`un-${index}`} className="flex border-b border-gray-300">
              {Object.keys(universityKey).map((cell, cellIndex) => {
                return (
                  cell !== 'major_id' &&
                  cell !== 'university_name' &&
                  (cellIndex === 1 || cellIndex === 2) && (
                    <li
                      key={`cell-${cellIndex}`}
                      className={`${
                        cellIndex === 1 ? 'w-[50%]' : 'flex-1'
                      } relative border-r border-gray-300 break-words p-2 flex items-center`}
                    >
                      {cellIndex === 1 ? (
                        <ul>
                          <li
                            className="hover:underline cursor-pointer hover:text-black/60"
                            onClick={() =>
                              showMajorDetails(universityKey.major_id)
                            }
                          >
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
                          onWheel={handleWheel}
                          onFocus={e => e.target.select()}
                          onChange={e => {
                            handleSeatsChange(e, index, cell);
                          }}
                          value={universityKey[cell]}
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
        <ul className="flex border-b border-gray-300">
          <li className="w-[50%] text-center  border-r border-gray-300 break-words p-2">
            {t('totalEnteredSeats')}
          </li>
          <li className="flex-1 relative border-r border-gray-300 break-words p-2 flex items-center">
            <input
              dir="ltr"
              disabled
              type="number"
              value={totalSeatsSum || 0}
              className="w-full h-full p-1 m-0 border-2 border-gray-400 no-arrows cursor-not-allowed bg-secondary-gray"
            />
          </li>
        </ul>
        <div className="bg-[#6d6d6dad] sticky bottom-0 z-10 flex justify-end">
          <Button btnType="button" onClick={handleSave}>
            {t('save')}
          </Button>
        </div>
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
