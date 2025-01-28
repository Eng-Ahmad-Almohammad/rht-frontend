'use client';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import FormErrorField from '@/app/_components/FormErrorField';
import { notificationSchema } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import LoadingOverlay from '@/app/_components/loading-overlay';

import { addNewSmsTemplate, getSMSTokens } from '@/lib/actions';
import ConfirmSaveCreateSms from './ConfirmSaveCreateSms';

const Notification = () => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const tranValidation = notificationSchema(t);
  const [formErrors, setFormErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingBTN, setLoadingBTN] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  const router = useRouter();
  const [confirmSaveSmsModal, setConfirmSaveSmsModal] = useState(false);
  const [refreshSms, setRefreshSms] = useState(false);
  const [active, setActive] = useState(true);
  const [isDefault, setIsDefault] = useState(true);
  const [templateData, setTemplateData] = useState({
    template_code: '',
    template_text: '',
    subject: '',
    is_active: active,
    is_default: isDefault
  });
  const textareaRef = useRef(null);
  const [tokens, setTokens] = useState([]);

  // Function to insert a token at the current cursor position
  const handleTokenClick = token => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    // Insert token into the current template text
    const newTemplateText =
      templateData.template_text.substring(0, start) +
      ` ${token} ` +
      templateData.template_text.substring(end);

    // Update the state
    setTemplateData(prev => ({
      ...prev,
      template_text: newTemplateText
    }));

    // Adjust cursor position after insertion
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd =
        start + token.length + 2;
      textarea.focus();
    }, 0);
  };

  async function fetchSMSTokens() {
    setLoading(true);
    const response = await getSMSTokens();
    if (response === null) {
      toast.error(t('failedToFetchSmsTokens'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return toast.error(t('failedToFetchPermissionsData'));
      }
      if (status === 200) {
        if (locale === 'ar') {
          setTokens(responseBody.placeholders.ar);
        } else {
          setTokens(responseBody.placeholders.en);
        }
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
      setLoading(false);
    }
    return { response };
  }
  const handleAddSMS = async () => {
    setFormErrors([]);
    setLoadingBTN(true);
    setBlockSubmit(true);
    setLoading(true);
    const validatedFields = tranValidation.safeParse(templateData);
    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoadingBTN(false);
      setBlockSubmit(false);
      setLoading(false);
    } else {
      // setLoading(true);
      setFormErrors([]);
      const templateBody = templateData;
      if (templateData.is_default && templateData.is_active === false) {
        toast.error(t('CannotSetDefaultTemplateAsInactive'));
        setLoading(false);
        setLoadingBTN(false);
        setBlockSubmit(false);
        return;
      }
      const response = await addNewSmsTemplate(templateBody, locale);
      if (response === null) {
        toast.error(t('failedToFetchTemplate'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          // eslint-disable-next-line consistent-return
          return signOut({ callbackUrl: '/login' });
        }
        if (status === 201) {
          toast.success(t('templateHasBeenAddedSuccessfully'));
          setTimeout(() => {
            router.push('/settings/notifications');
          }, 3000);
        } else if (status === 400) {
          setLoading(false);
          setFormErrors(pre => ({
            ...pre,
            template_code: responseBody.template_code
              ? responseBody?.template_code[0]
              : '',
            is_default: responseBody[0]
          }));

          setBlockSubmit(false);
          setLoadingBTN(false);
        } else if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    }
    // eslint-disable-next-line consistent-return
    return null;
  };

  function handleNotification(e) {
    e.preventDefault();
    if (isDefault) {
      setConfirmSaveSmsModal(true);
    } else {
      handleAddSMS(e);
    }
  }
  const handleChange = (e, inputName) => {
    if (inputName === 'is_default') {
      setTemplateData(prev => ({
        ...prev,
        is_default: !isDefault
      }));

      setIsDefault(!isDefault);
    } else if (inputName === 'is_active') {
      setTemplateData(prev => ({
        ...prev,
        is_active: !active
      }));
      setActive(!active);
    } else {
      setTemplateData(prev => ({
        ...prev,
        [inputName]: e.target.value
      }));
    }
  };

  useEffect(() => {
    fetchSMSTokens();
  }, []);

  return (
    <>
      <div className="grid grid-cols-12 p-5 gap-4">
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('addNotification')}</span>
        </div>

        <div className="bg-white col-start-1 col-span-12 rounded-md p-5">
          {loading === true ? (
            <div className="w-[60px] h-[60px]">
              <LoadingOverlay />
            </div>
          ) : (
            <>
              <form
                id="AddNotificationForm"
                onSubmit={e => handleNotification(e)}
                className="grid grid-cols-2 gap-4 mb-6"
              >
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="template_code"
                  >
                    {t('templateCode')}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="template_code"
                    type="text"
                    name="template_code"
                    value={templateData.template_code}
                    onChange={e => handleChange(e, 'template_code')}
                  />
                  <FormErrorField error={formErrors?.template_code} />
                </div>

                <div className="col-span-2 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="subject"
                  >
                    {t('templateSubject')}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="subject"
                    type="text"
                    name="subject"
                    value={templateData.subject}
                    onChange={e => handleChange(e, 'subject')}
                  />
                  <FormErrorField error={formErrors?.subject} />
                </div>
                <div className="grid grid-cols-2 gap-4 col-span-2">
                  <div className="px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="templateStatus"
                    >
                      {t('templateStatus')}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center space-x-4">
                      <label className="inline-flex items-center">
                        <input
                          type="radio"
                          name="is_active"
                          value="true"
                          checked={active === true}
                          onChange={e => handleChange(e, 'is_active')}
                          className="form-radio text-primary-darkGreen"
                        />
                        <span className="ml-2 text-gray-700 px-2">
                          {t('active')}
                        </span>
                      </label>
                      <label className="inline-flex items-center px-2">
                        <input
                          type="radio"
                          name="is_active"
                          value="false"
                          checked={active === false}
                          onChange={e => handleChange(e, 'is_active')}
                          className="form-radio text-primary-darkGreen"
                        />
                        <span className="ml-2 text-gray-700 px-2">
                          {t('notActive')}
                        </span>
                      </label>
                    </div>
                    <FormErrorField error={formErrors?.is_active} />
                  </div>
                  <div className="px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="templateIsDefault"
                    >
                      {t('templateIsDefault')}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center space-x-4">
                      <label className="inline-flex items-center">
                        <input
                          type="radio"
                          name="is_default"
                          value="true"
                          checked={isDefault === true}
                          onChange={e => handleChange(e, 'is_default')}
                          className="form-radio text-primary-darkGreen"
                        />
                        <span className="ml-2 text-gray-700 px-2">
                          {t('yes')}
                        </span>
                      </label>
                      <label className="inline-flex items-center px-2">
                        <input
                          type="radio"
                          name="is_default"
                          value="false"
                          checked={isDefault === false}
                          onChange={e => handleChange(e, 'is_default')}
                          className="form-radio text-primary-darkGreen"
                        />
                        <span className="ml-2 text-gray-700 px-2">
                          {t('no')}
                        </span>
                      </label>
                    </div>
                    <FormErrorField error={formErrors?.is_default} />
                  </div>
                </div>
                <div className="col-span-4 px-3 mb-4">
                  <div style={{ marginBottom: '10px' }}>
                    {tokens.map(token => (
                      <button
                        key={token}
                        type="button"
                        onClick={() => handleTokenClick(token)}
                        style={{
                          margin: '5px',
                          padding: '5px 10px',
                          cursor: 'pointer',
                          backgroundColor: '#3E4B39',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '5px'
                        }}
                      >
                        {token}
                      </button>
                    ))}
                  </div>
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="template_text"
                  >
                    {t('templateText')} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="template_text"
                    ref={textareaRef}
                    value={templateData.template_text}
                    onChange={e => handleChange(e, 'template_text')}
                    rows="5"
                    cols="50"
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '5px',
                      border: '1px solid #ccc',
                      fontSize: '16px'
                    }}
                  />

                  <FormErrorField error={formErrors?.template_text} />
                </div>
              </form>

              <div className="w-full flex flex-row justify-between">
                <Link
                  href="/settings/notifications"
                  className="bg-primary-red p-3 text-white text-center rounded-md min-w-24 hover:bg-red-500 mx-5"
                  disabled={loadingBTN || blockSubmit}
                >
                  {t('cancel')}
                </Link>
                <button
                  form="AddNotificationForm"
                  type="submit"
                  disabled={loadingBTN || blockSubmit}
                  className="text-center bg-primary-darkGreen min-w-[55px] text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
                >
                  {t('save')}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      {confirmSaveSmsModal && (
        <ConfirmSaveCreateSms
          refreshSms={refreshSms}
          setRefreshSms={setRefreshSms}
          confirmSaveSmsModal={confirmSaveSmsModal}
          setConfirmSaveSmsModal={setConfirmSaveSmsModal}
          onConfirm={e => handleAddSMS(e)}
        />
      )}

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={locale === 'ar'}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default Notification;
