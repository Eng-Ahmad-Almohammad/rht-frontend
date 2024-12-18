/* eslint-disable no-unused-vars */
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
import Loading from '@/app/_components/Loading';
import { signOut } from 'next-auth/react';
import LoadingOverlay from '@/app/_components/loading-overlay';
/* eslint-disable camelcase */

const Notification = () => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const tranValidation = notificationSchema(t);
  const [formErrors, setFormErrors] = useState([]);
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadingBTN, setLoadingBTN] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);

  const [template, setTemplate] = useState('');
  const textareaRef = useRef(null);

  const tokens = ['{{StudentName}}', '{{Major}}', '{{University}}'];

  // Function to insert a token at the current cursor position
  const handleTokenClick = token => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;

    const end = textarea.selectionEnd;

    const newValue =
      template.substring(0, start) + token + template.substring(end);
    setTemplate(newValue);

    // Move cursor to the end of the inserted token
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + token.length;
      textarea.focus();
    }, 0);
  };

  // Function to handle text area changes
  const handleTemplateChange = e => {
    setTemplate(e.target.value);
  };

  // eslint-disable-next-line space-before-function-paren
  function handleNotification(e) {
    setFormErrors([]);
    e.preventDefault();
    // setLoadingBTN(true);
    // setBlockSubmit(true);
    const templateCode = e.target.templateCode.value;
    const templateSubject = e.target.templateSubject.value;
    const templateText = e.target.templateText.value;
    const templateStatus = e.target.templateStatus.value;

    const validatedFields = tranValidation.safeParse({
      templateCode: templateCode,
      templateSubject: templateSubject,
      templateText: templateText,
      templateStatus: templateStatus
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoadingBTN(false);
      setBlockSubmit(false);
    } else {
      setFormErrors([]);
      const templateBody = {
        templateCode: templateCode,
        templateSubject: templateSubject,
        templateText: templateText,
        templateStatus: templateStatus
      };

      // const response = await addNewtemplate(templateBody, i18n.language);
      // if (response === null) {
      //   toast.error(t('failedToFetchTemplate');
      // } else {
      //   const { status, responseBody } = response;
      //   if (status === 401) {
      //      return signOut({ callbackUrl: '/login' });
      //     return toast.error('signOut');
      //   }
      //   if (status === 201) {
      //     toast.success(t('templateHasBeenAddedSuccessfully'));
      //     setTimeout(() => {
      //       router.push('/users');
      //     }, 3000);
      //   } else if (status === 400) {
      //     setFormErrors(responseBody);
      //     setBlockSubmit(false);
      //   } else if (status === 403) {
      //     toast.error(t('youDoNotHavePermission'));
      //   } else {
      //     toast.error(t('contactAdmin'));
      //   }
      // }
      // setLoadingBTN(false);
    }
  }

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={locale === 'ar'}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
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
                    htmlFor="templateCode"
                  >
                    {t('templateCode')}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="templateCode"
                    type="text"
                    name="templateCode"
                  />
                  <FormErrorField error={formErrors?.templateCode} />
                </div>

                <div className="col-span-2 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="templateSubject"
                  >
                    {t('templateSubject')}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="templateSubject"
                    type="text"
                    name="templateSubject"
                  />
                  <FormErrorField error={formErrors?.templateSubject} />
                </div>

                <div className="col-span-3 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="templateStatus"
                  >
                    {t('templateStatus')}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="templateStatus"
                        value={isActive}
                        onChange={() => setIsActive(!isActive)}
                        defaultChecked={true}
                        className="form-radio text-primary-darkGreen"
                      />

                      <span className="ml-2 text-gray-700 px-2">
                        {t('effective')}
                      </span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="isActive"
                        value={isActive}
                        onChange={() => setIsActive(!isActive)}
                        className="form-radio text-primary-darkGreen"
                      />
                      <span className="ml-2 text-gray-700 px-2">
                        {t('ineffective')}
                      </span>
                    </label>
                  </div>
                  <FormErrorField error={formErrors?.templateStatus} />
                </div>

                <div className="col-span-4 px-3 mb-4">
                  <div style={{ marginBottom: '10px' }}>
                    {tokens.map(token => (
                      <button
                        key={token}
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
                    htmlFor="templateText"
                  >
                    {t('templateText')} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    ref={textareaRef}
                    value={template}
                    onChange={handleTemplateChange}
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

                  <FormErrorField error={formErrors?.templateText} />
                </div>
              </form>

              <div className="w-full flex flex-row justify-between">
                <Link
                  href="/settings/notification"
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
                  {loadingBTN ? (
                    <LoadingOverlay w={'12px'} h={'12px'} />
                  ) : (
                    t('create')
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Notification;
