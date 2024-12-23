'use client';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import FormErrorField from '@/app/_components/FormErrorField';
import { updateNotificationSchema } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import {
  getSMSTemplateById,
  getSMSTokens,
  updateSMSTemplate
} from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import LoadingOverlay from '@/app/_components/loading-overlay';

const HandleEdit = ({ id }) => {
  const { t } = useTranslation(['translation']);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const tranValidation = updateNotificationSchema(t);
  const [active, setActive] = useState(true);
  const [formErrors, setFormErrors] = useState([]);
  const [data, setData] = useState({});
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadingBTN, setLoadingBTN] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  const [template, setTemplate] = useState('');
  const textareaRef = useRef(null);
  const [tokens, setTokens] = useState([]);

  const disabledFieldsClasses =
    'cursor-not-allowed mb-3 block w-full bg-gray-100 text-gray-500 border border-gray-300 rounded-md py-2 px-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400';

  async function FetchTemplateData() {
    setLoading(true);
    const response = await getSMSTemplateById(id);
    if (response === null) {
      toast.error(t('failedToFetchTemplate'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setData(responseBody);
        setTemplate(responseBody.template_text);
        setActive(responseBody.is_active);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  }

  async function handleTemplateEdit(e) {
    e.preventDefault();
    setFormErrors([]);
    setLoadingBTN(true);
    setBlockSubmit(true);
    setLoading(true);
    const template_code = e.target.template_code.value;
    const subject = e.target.subject.value;
    const is_active = e.target.is_active.value;
    const template_text = e.target.template_text.value;
    const validatedFields = tranValidation.safeParse({
      subject: subject,
      template_code: template_code,
      template_text: template_text,
      is_active: is_active
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoadingBTN(false);
      setBlockSubmit(false);
      setLoading(false);
    } else {
      setLoading(true);
      setFormErrors([]);
      const template = {
        subject: subject,
        template_code: template_code,
        template_text: template_text,
        is_active: is_active
      };
      const response = await updateSMSTemplate(id, template);
      if (response === null) {
        toast.error(t('failedToFetchTemplate'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          return signOut({ callbackUrl: '/login' });
        }
        if (status === 200) {
          toast.success(t('templateHasBeenUpdatedSuccessfully'));
          setTimeout(() => {
            router.push('/settings/notifications');
          }, 3000);
        } else if (status === 400) {
          setFormErrors(responseBody);
          setBlockSubmit(false);
        } else if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    }
    return { validatedFields };
  }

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

  // eslint-disable-next-line consistent-return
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
    }
    setLoading(false);
  }

  useEffect(() => {
    FetchTemplateData();
    fetchSMSTokens();
  }, []);

  return (
    <>
      <div className="grid grid-cols-12 p-5 gap-4">
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('editUser')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-5">
          {loading === true ? (
            <div className="w-[60px] h-[60px]">
              <LoadingOverlay />
            </div>
          ) : (
            <>
              <form
                id="EditTemplateForm"
                onSubmit={e => handleTemplateEdit(e)}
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
                    disabled={true}
                    defaultValue={data.template_code}
                    className={disabledFieldsClasses}
                    type="text"
                    name="template_code"
                  />
                  <FormErrorField error={formErrors?.template_code} />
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
                    defaultValue={data.subject}
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="templateSubject"
                    type="text"
                    name="subject"
                  />
                  <FormErrorField error={formErrors?.subject} />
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
                        name="is_active"
                        value="true"
                        checked={active === true}
                        onChange={() => setActive(true)}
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
                        onChange={() => setActive(false)}
                        className="form-radio text-primary-darkGreen"
                      />
                      <span className="ml-2 text-gray-700 px-2">
                        {t('notActive')}
                      </span>
                    </label>
                  </div>
                  <FormErrorField error={formErrors?.is_active} />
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
                    htmlFor="templateText"
                  >
                    {t('templateText')} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="template_text"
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
                  form="EditTemplateForm"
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

export default HandleEdit;
