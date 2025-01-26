'use client';

import Tab from '@/app/_components/tab/tab';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '@/app/_components/button';
import {
  exportStudentResultExecl,
  getIsAcceptTransferAllowed,
  getNote,
  GetSystemStatus,
  toggleFinalApprove,
  toggleFirstApprove,
  toggleHeighEducationApprove,
  sendSMS
} from '@/lib/actions';
import { toast } from 'react-toastify';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { signOut, getSession } from 'next-auth/react';
import AcceptTransfers from './AcceptTransfers';
import NoteModal from './Note';
import WarningBannar from '@/app/_components/final-result/WarningBannar';
import AcceptTransfersMinistry from './AcceptTransferM';

const FinalList = () => {
  const { t, i18n } = useTranslation(['translation']);
  const [data, setData] = useState();
  const [ministryTabs, setMinistryTabs] = useState();
  const [loading, setLoading] = useState(true);
  const [userPermissions, setUserPermissions] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isTransferDone, setIsTransferDone] = useState(false);
  const [isFirstApprove, setIsFirstApprove] = useState(false);
  const [heighEductionApproval, setHeighEductionApproval] = useState(false);
  const [isFinalApproval, setIsFinalApproval] = useState(false);
  const [show, setShow] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [notes, setNotes] = useState([]);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const getData = async () => {
      const data = await getSession();
      setUserPermissions(data?.user?.permissions);
      setIsAdmin(data?.user?.isAdmin);
      const responses = await Promise.all([
        getIsAcceptTransferAllowed(),
        GetSystemStatus(currentYear),
        getNote()
      ]);

      responses.forEach((response, index) => {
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
            if (index === 0) {
              // First API response
              setIsTransferDone(responseBody.has_new_major);
            } else if (index === 1) {
              // Second API response

              setIsFirstApprove(responseBody.first_approved);
              setHeighEductionApproval(responseBody.high_education_approved);
              setIsFinalApproval(responseBody.final_approved);
            } else if (index === 2) {
              const parsedNotes = responseBody.map(value => {
                return `${i18n.language === 'ar' ? value?.created_by?.full_name_ar || '' : value?.created_by?.full_name_en || ''}: ${value?.text}`;
              });
              setNotes(parsedNotes);
            }
            setLoading(false);
          } else {
            toast.error(t('contactAdmin'));
            setLoading(false);
          }
        }
      });

      setData([
        {
          name: t('regular'),
          certificate_type: 1,
          componant: <AcceptTransfers key={1} certificate_type={1} />
        },
        {
          name: t('foreign'),
          certificate_type: 3,
          componant: <AcceptTransfers key={3} certificate_type={3} />
        },
        {
          name: t('repeated'),
          certificate_type: 2,
          componant: <AcceptTransfers key={2} certificate_type={2} />
        },
        {
          name: t('internal'),
          certificate_type: 4,
          componant: <AcceptTransfers key={4} certificate_type={4} />
        }
      ]);

      setMinistryTabs([
        {
          name: t('regular'),
          certificate_type: 1,
          componant: <AcceptTransfersMinistry key={1} certificate_type={1} />
        },
        {
          name: t('foreign'),
          certificate_type: 3,
          componant: <AcceptTransfersMinistry key={3} certificate_type={3} />
        },
        {
          name: t('repeated'),
          certificate_type: 2,
          componant: <AcceptTransfersMinistry key={2} certificate_type={2} />
        }
      ]);
    };
    getData();
  }, [refresh]);

  const createBlob = async blob => {
    return await new Promise(resolve => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'objected students results.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      resolve();
    });
  };

  const handleExportExcel = async () => {
    const response = await exportStudentResultExecl(i18n.language);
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

  const handleAcceptTransfer = async () => {
    setLoading(true);
    const response = await toggleFirstApprove();
    if (response === null) {
      toast.error(t('somethingWentWring'));
      setLoading(false);
    } else {
      const { status } = response;
      if (status === 401) {
        signOut();
        return;
      }
      if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setLoading(false);
      } else if (status === 200) {
        setIsFirstApprove(true);
        toast.success(t('resultIsSentToHighEduction'));
        setLoading(false);
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
      }
    }
  };

  const handleHighEductionAccept = async () => {
    setLoading(true);
    const response = await toggleHeighEducationApprove();
    if (response === null) {
      toast.error(t('somethingWentWring'));
      setLoading(false);
    } else {
      const { status } = response;
      if (status === 401) {
        signOut();
        return;
      }
      if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setLoading(false);
      } else if (status === 200) {
        setHeighEductionApproval(true);
        toast.success(t('acceptHeighEduction'));
        setLoading(false);
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
      }
    }
  };

  // eslint-disable-next-line require-await
  const handleHighEductionReject = async () => {
    setShow(true);
  };

  const handleFinalApproval = async () => {
    setLoading(true);
    const response = await toggleFinalApprove();
    if (response === null) {
      toast.error(t('somethingWentWring'));
      setLoading(false);
    } else {
      const { status } = response;
      if (status === 401) {
        signOut();
        return;
      }
      if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setLoading(false);
      } else if (status === 200) {
        toast.success(t('sendingSmsInBackground'));
        setIsFinalApproval(true);
        setLoading(false);
        const response = await sendSMS();
        const { status, responseBody } = response;
        if (status === 401) {
          // eslint-disable-next-line consistent-return
          return signOut();
        }
        if (status === 200) {
          toast.success(t('finalApproval'));
          toast.success(t('sendSMS'));
          setLoading(false);
        } else if (status === 403) {
          setLoading(false);
          toast.error(t('youDoNotHavePermission'));
        } else if (status === 400) {
          setLoading(false);
          toast.error(responseBody.error);
        } else {
          setLoading(false);
          toast.error(t('contactAdmin'));
        }
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
      }
    }
  };
  return (
    <>
      {notes.length > 0 && <WarningBannar notes={notes} />}
      <div className="grid grid-cols-12 p-5 gap-4">
        {loading && <LoadingOverlay width={50} height={25} />}
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl py-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('finalListOfTransfers')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
          <Button
            onClick={() => {
              setLoading(true);
              handleExportExcel();
            }}
          >
            {t('exportToExcel')}
          </Button>
          {(userPermissions.includes('6') || isAdmin) &&
          isTransferDone &&
          !isFirstApprove &&
          !isFinalApproval ? (
            <Button onClick={handleAcceptTransfer}>
              {t('acceptTransfers')}
            </Button>
          ) : (
            ''
          )}
          {(userPermissions.includes('12') || isAdmin) &&
          isFirstApprove &&
          !heighEductionApproval &&
          !isFinalApproval ? (
            <>
              {' '}
              {userPermissions.includes('12') && (
                <Button onClick={handleHighEductionAccept}>
                  {t('higherEductionAcceptTransfers')}
                </Button>
              )}
              <Button
                onClick={handleHighEductionReject}
                className="bg-primary-red  hover:bg-red-500"
              >
                {t('rejectTransfers')}
              </Button>
            </>
          ) : (
            ''
          )}

          {(userPermissions.includes('6') || isAdmin) &&
          heighEductionApproval &&
          !isFinalApproval ? (
            <Button onClick={handleFinalApproval}>{t('finalAccept')}</Button>
          ) : (
            ''
          )}

          {(userPermissions.includes('6') || isAdmin) && isFinalApproval ? (
            <Button btnType="link" url="/other-message">
              {t('sendOtherMessages')}
            </Button>
          ) : (
            ''
          )}
          {userPermissions && userPermissions.includes('12') ? (
            <Tab tabs={ministryTabs} />
          ) : (
            <Tab tabs={data} />
          )}
        </div>
        {show && (
          <NoteModal
            show={show}
            setShow={setShow}
            setRefresh={setRefresh}
            setLoading={setLoading}
            setIsFirstApprove={setIsFirstApprove}
          />
        )}
      </div>
    </>
  );
};

export default FinalList;
