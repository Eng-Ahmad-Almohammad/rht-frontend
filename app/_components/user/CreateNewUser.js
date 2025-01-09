'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import FormErrorField from '@/app/_components/FormErrorField';
import {
  createUserSchema,
  fullNameArSchema,
  fullNameEnSchema,
  military_rank
} from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import {
  addNewUser,
  GetPermissions,
  GetRanks,
  validateUniqueness,
  verifyUserContact
} from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';
import Tooltip from '@/app/_components/Tooltip';
import VerificationModal from './VerificationModal';

/* eslint-disable camelcase */

const CreateNewUser = () => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const tranValidation = createUserSchema(t);
  const [ranks, setRanks] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [formErrors, setFormErrors] = useState({
    username: null,
    phone_number: null,
    email: null
  });
  const [isAdmin, setIsAdmin] = useState(true);
  const animatedComponents = makeAnimated();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [filters, setFilters] = useState([]);
  const [debouncedValue, setDebouncedValue] = useState(filters);
  const [show, setShow] = useState(false);
  const [fieldToChange, setFieldToChange] = useState('');

  const [isVerify, setIsVerify] = useState({
    mobileNum: false,
    email: false
  });

  const [verifyButton, setVerifyButton] = useState({
    mobileNum: true,
    email: true
  });

  const [inputValidationValue, setInputValidationValue] = useState({
    email: '',
    mobileNum: ''
  });

  async function GetRanksData() {
    setLoading(true);
    const response = await GetRanks();

    if (response === null) {
      toast.error(t('failedToFetchRanksData'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setRanks(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  }
  async function GetPermissionsData() {
    setLoading(true);
    const response = await GetPermissions();
    if (response === null) {
      toast.error(t('failedToFetchPermissionsData'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return toast.error(t('failedToFetchPermissionsData'));
      }
      if (status === 200) {
        setPermissions(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  }

  async function fetchValidateUniqueness(field, value) {
    const requestBody = {
      [field]: value
    };
    if (field === 'username') {
      const response = await validateUniqueness(requestBody, locale);
      if (response === null) {
        toast.error(t('failedToFetchPermissionsData'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          return toast.error(t('failedToFetchPermissionsData'));
        } else if (status === 400) {
          setFormErrors(pre => ({
            ...pre,
            username: responseBody.username[0]
          }));
        } else if (status === 200) {
          setFormErrors(pre => ({
            ...pre,
            username: null
          }));
        } else if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    } else if (field === 'email') {
      const response = await validateUniqueness(requestBody, locale);
      setVerifyButton(pre => ({
        ...pre,
        email: true
      }));
      setInputValidationValue(pre => ({
        ...pre,
        email: value
      }));
      if (response === null) {
        toast.error(t('failedToFetchPermissionsData'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          return toast.error(t('failedToFetchPermissionsData'));
        } else if (status === 400) {
          setFormErrors(pre => ({
            ...pre,
            email: responseBody.email[0]
          }));
          setVerifyButton(pre => ({
            ...pre,
            email: true
          }));
        } else if (status === 200) {
          setFormErrors(pre => ({
            ...pre,
            email: null
          }));
          setVerifyButton(pre => ({
            ...pre,
            email: false
          }));
        } else if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    } else if (field === 'phone_number') {
      const response = await validateUniqueness(requestBody, locale);
      setVerifyButton(pre => ({
        ...pre,
        mobileNum: true
      }));
      setInputValidationValue(pre => ({
        ...pre,
        mobileNum: value
      }));
      if (response === null) {
        toast.error(t('failedToFetchPermissionsData'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          return toast.error(t('failedToFetchPermissionsData'));
        } else if (status === 400) {
          setFormErrors(pre => ({
            ...pre,
            phone_number: responseBody.phone_number[0]
          }));
          setVerifyButton(pre => ({
            ...pre,
            mobileNum: true
          }));
        } else if (status === 200) {
          setFormErrors(pre => ({
            ...pre,
            phone_number: null
          }));
          setVerifyButton(pre => ({
            ...pre,
            mobileNum: false
          }));
        } else if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    }
    return requestBody;
  }
  // eslint-disable-next-line space-before-function-paren
  async function CreateUser(e) {
    setFormErrors([]);
    e.preventDefault();
    setLoading(true);
    setBlockSubmit(true);
    const username = e.target.username.value;
    const full_name_ar = e.target.full_name_ar.value;
    const full_name_en = e.target.full_name_en.value;
    const military_rank = e.target.military_rank.value;
    const email = e.target.email.value;
    const isAdmin = e.target.isAdmin.value;
    const permissions = selectedPermissions;
    const phone_number = e.target.phone_number.value;

    const validatedFields = tranValidation.safeParse({
      military_rank: military_rank,
      username: username,
      full_name_ar: full_name_ar,
      full_name_en: full_name_en,
      email: email,
      isAdmin: isAdmin,
      permission: permissions,
      phone_number: phone_number
    });

    if (!validatedFields.success) {
      const fieldErrors = validatedFields.error.flatten().fieldErrors;
      setFormErrors(fieldErrors);
      setLoading(false);
      setBlockSubmit(false);
    } else {
      setFormErrors([]);
      const user = {
        username: username,
        full_name_ar: full_name_ar,
        full_name_en: full_name_en,
        phone_number: phone_number,
        military_rank_id: military_rank,
        is_admin: isAdmin,
        permissions_ids: permissions,
        email: email
      };
      const response = await addNewUser(user, i18n.language);
      if (response === null) {
        setLoading(false);
        toast.error(t('failedToFetchUser'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          setLoading(false);
          return signOut();
        }
        if (status === 201) {
          toast.success(t('userHasBeenAddedSuccessfully'));
          setTimeout(() => {
            router.push('/users');
            setLoading(false);
          }, 3000);
        } else if (status === 400) {
          setFormErrors(responseBody);
          if (
            responseBody.username ||
            responseBody.phone_number ||
            responseBody.email
          ) {
            setBlockSubmit(true);
            setLoading(false);
          } else {
            setLoading(false);
            setBlockSubmit(false);
          }
        } else if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
          setLoading(false);
        } else {
          toast.error(t('contactAdmin'));
          setLoading(false);
        }
      }
    }
  }

  const handleChange = selected => {
    // Ensure selectedPermissions is always an array of strings
    setSelectedPermissions(
      selected ? selected.map(option => option.value) : []
    );
  };

  const options =
    permissions?.length > 0
      ? permissions.map(perm => ({
          value: perm?.id,
          label: locale === 'en' ? perm?.name_en : perm?.name_ar
        }))
      : [];

  const handleInputChange = e => {
    const { name, value } = e.target;
    let schema;
    if (name === 'full_name_en') {
      schema = fullNameEnSchema(t);
    } else if (name === 'full_name_ar') {
      schema = fullNameArSchema(t);
    } else if (name === 'military_rank') {
      schema = military_rank(t);
    }

    const result = schema?.safeParse(value);

    setFormErrors(prev => ({
      ...prev,
      [name]: result?.error?.errors[0]?.message
    }));
  };

  useEffect(() => {
    if (formErrors) {
      const fieldErrors = Object.values(formErrors).filter(Boolean);
      if (fieldErrors.length > 0) {
        setBlockSubmit(true);
      } else {
        setBlockSubmit(false);
      }
    }
  }, [formErrors]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(filters);
    }, 500);
    return () => {
      clearTimeout(handler);
    };
  }, [filters]);

  useEffect(() => {
    fetchValidateUniqueness();

    if (debouncedValue) {
      fetchValidateUniqueness();
    }
  }, [debouncedValue]);

  useEffect(() => {
    GetRanksData();
    GetPermissionsData();
  }, []);

  async function handleVerifyEmail() {
    const email = {
      email: inputValidationValue.email
    };
    const response = await verifyUserContact(email);
    if (response === null) {
      toast.error(t('failedToFetchRanksData'));
    } else {
      const { status } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 201) {
        // toast.success(t('otpIsSent'));
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    return email;
  }
  async function handleVerifyPhone() {
    const mobile = {
      phone_number: inputValidationValue.mobileNum
    };
    const response = await verifyUserContact(mobile);
    if (response === null) {
      toast.error(t('failedToFetchRanksData'));
    } else {
      const { status } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 201) {
        // toast.success(t('otpIsSent'));
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    return mobile;
  }

  return (
    <>
      <div className="grid grid-cols-12 p-5 gap-4">
        <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
          <span>
            <Image src="/home.png" width={25} height={25} alt="logo" />
          </span>
          <span className="px-2">{t('createUserPageTittle')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-5">
          {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
          <>
            <form
              id="AddUserForm"
              onSubmit={e => CreateUser(e)}
              className="grid grid-cols-2 gap-4 mb-6"
            >
              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="militaryRank"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('militaryRank')}
                    <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-10"
                      place="bottom"
                      content={[
                        locale === 'ar'
                          ? 'يجب اختيار رتبة عسكرية'
                          : 'You must select a military rank.'
                      ]}
                    />
                  </span>
                </label>
                <select
                  onChange={handleInputChange}
                  id="military_rank"
                  name="military_rank"
                  className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                  defaultValue=""
                >
                  <option value="" disabled>
                    -- {t('selectRank')} --
                  </option>
                  {ranks.map(option => (
                    <option key={option.id} value={option.id}>
                      {locale === 'en' ? option.name_en : option.name_ar}
                    </option>
                  ))}
                </select>
                <FormErrorField error={formErrors?.military_rank} />
              </div>
              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="username"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('username')}
                    <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-1"
                      place="bottom"
                      content={[
                        locale === 'ar'
                          ? 'يجب إضافة ثلاثة أحرف على الأقل .'
                          : 'At least three characters must be added.',
                        locale === 'ar'
                          ? 'يُسمح فقط بالأحرف، وعلامات الاقتباس، والشرطات السفلية، والواصلات، والنقاط، دون مسافات.'
                          : 'Only letters, quotation marks, underscores, hyphens, and periods are allowed, no spaces.'
                      ]}
                    />
                  </span>
                </label>
                <input
                  className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  onChange={e =>
                    fetchValidateUniqueness('username', e.target.value)
                  }
                  id="username"
                  type="text"
                  name="username"
                />
                <FormErrorField error={formErrors?.username} />
              </div>

              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="full_name_ar"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('userNameAr')}
                    <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-2"
                      place="bottom"
                      content={[
                        locale === 'ar'
                          ? 'يجب أن يكون الحقل باللغة العربية .'
                          : 'The field must be in Arabic.'
                      ]}
                    />
                  </span>
                </label>
                <input
                  onChange={handleInputChange}
                  className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  id="full_name_ar"
                  type="text"
                  name="full_name_ar"
                />
                <FormErrorField error={formErrors?.full_name_ar} />
              </div>

              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="full_name_en"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('userNameEn')}
                    <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-3"
                      place="bottom"
                      content={[
                        locale === 'ar'
                          ? 'يجب أن يكون الحقل باللغة الإنجليزية'
                          : 'The field must be in English.'
                      ]}
                    />
                  </span>
                </label>
                <input
                  onChange={handleInputChange}
                  className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                  id="full_name_en"
                  type="text"
                  name="full_name_en"
                />
                <FormErrorField error={formErrors.full_name_en} />
              </div>

              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="phone_number"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('phoneNumber')} <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-4"
                      place="bottom"
                      content={[
                        locale === 'ar'
                          ? 'هذا الحقل يجب ان يكون 9 ارقام'
                          : 'This field must be 9 digits.',
                        locale === 'ar'
                          ? 'يجب أن يبدأ رقم الهاتف بـ 77 أو 78 أو 79.'
                          : 'The phone number must start with 77, 78, or 79.'
                      ]}
                    />
                  </span>
                </label>
                <div className="flex flex-wrap md:flex-nowrap gap-3">
                  <input
                    className="mb-0 flex-grow text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    onChange={e => {
                      fetchValidateUniqueness('phone_number', e.target.value);
                    }}
                    id="phone_number"
                    type="text"
                    name="phone_number"
                  />
                  <button
                    disabled={verifyButton.mobileNum}
                    type="button"
                    onClick={() => {
                      handleVerifyPhone();
                      setFieldToChange('phone');
                      setShow(true);
                    }}
                    className={
                      verifyButton.mobileNum
                        ? 'bg-[#a5b99d] cursor-not-allowed text-white p-3 rounded-md'
                        : 'text-center bg-primary-darkGreen text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen w-full md:w-auto'
                    }
                  >
                    {t('verifyFromMobileNum')}
                  </button>
                </div>

                <FormErrorField error={formErrors?.phone_number} />
              </div>
              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="email"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('email')} <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-5"
                      place="bottom"
                      content={[
                        locale === 'ar'
                          ? 'أدخل عنوان بريد إلكتروني صحيح. تجنب المسافات أو الأحرف الخاصة.'
                          : 'Enter a valid email address. Avoid spaces or special characters.',
                        locale === 'ar'
                          ? 'يرجى إدخال عنوان بريد إلكتروني صالح (مثل name@example.com).'
                          : 'Please enter a valid email address (e.g., name@example.com).'
                      ]}
                    />
                  </span>
                </label>
                <div className="flex flex-wrap md:flex-nowrap gap-3">
                  <input
                    className="mb-0 flex-grow text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    onChange={e => {
                      fetchValidateUniqueness('email', e.target.value);
                      setVerifyButton(pre => ({
                        ...pre,
                        email: false
                      }));
                    }}
                    id="email"
                    type="text"
                    name="email"
                  />
                  <button
                    disabled={verifyButton.email}
                    type="button"
                    onClick={() => {
                      handleVerifyEmail();
                      setFieldToChange('email');
                      setShow(true);
                    }}
                    className={
                      verifyButton.email
                        ? 'bg-[#a5b99d] cursor-not-allowed text-white p-3 rounded-md'
                        : 'text-center bg-primary-darkGreen text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen w-full md:w-auto'
                    }
                  >
                    {t('verifyFromEmail')}
                  </button>
                </div>
                <FormErrorField error={formErrors?.email} />
              </div>
              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="isAdmin"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('isAdmin')}
                    <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-8"
                      place="bottom"
                      content={[
                        locale === 'ar'
                          ? '`اختر "نعم" إذا كان يجب أن يكون لهذا المستخدم صلاحيات المسؤول.'
                          : 'Select "Yes" if this user should have admin privileges.',
                        locale === 'ar'
                          ? 'المسؤولون يمكنهم إدارة المستخدمين والإعدادات. اختر "لا" للمستخدمين العاديين.'
                          : 'Admins can manage users and settings. Choose "No" for regular users.',
                        locale === 'ar'
                          ? 'منح صلاحيات المسؤول فقط للمستخدمين الموثوقين.'
                          : 'Grant admin access only to trusted users.'
                      ]}
                    />
                  </span>
                </label>
                <div className="flex items-center space-x-4">
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="isAdmin"
                      value={isAdmin}
                      onChange={() => setIsAdmin(!isAdmin)}
                      defaultChecked={true}
                      className="form-radio text-primary-darkGreen"
                    />

                    <span className="ml-2 text-gray-700 px-2">{t('yes')}</span>
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="isAdmin"
                      value={isAdmin}
                      onChange={() => setIsAdmin(!isAdmin)}
                      className="form-radio text-primary-darkGreen"
                    />
                    <span className="ml-2 text-gray-700 px-2">{t('no')}</span>
                  </label>
                </div>
                <FormErrorField error={formErrors?.isAdmin} />
              </div>

              {!isAdmin && (
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="permission"
                  >
                    <span className="flex flex-row gap-1 items-center">
                      {t('permission')}
                      <span className="text-red-500"> * </span>
                      <Tooltip
                        id="my-tooltip-9"
                        place="top"
                        content={[
                          locale === 'ar'
                            ? 'يمكنك اختيار أذونات متعددة حسب الحاجة.'
                            : 'You can choose multiple permissions as required'
                        ]}
                      />
                    </span>
                  </label>
                  <Select
                    name="permission"
                    closeMenuOnSelect={false}
                    components={animatedComponents}
                    isMulti
                    options={options}
                    placeholder={
                      locale === 'en' ? 'Choose Roles' : 'إختر الصلاحيات'
                    }
                    onChange={handleChange}
                  />
                  {!isAdmin && formErrors?.permission && (
                    <FormErrorField error={formErrors?.permission} />
                  )}
                </div>
              )}
            </form>

            <div className="w-full flex flex-row justify-between">
              <Button
                btnType="link"
                url="/users"
                variation="dangerous"
                disabled={loading || blockSubmit}
              >
                {t('cancel')}
              </Button>
              <Button
                btnType="button"
                form="AddUserForm"
                type="submit"
                disabled={
                  loading ||
                  blockSubmit ||
                  isVerify.email === false ||
                  isVerify.mobileNum === false
                }
              >
                {t('create')}
              </Button>
            </div>
          </>
        </div>
        {show && (
          <VerificationModal
            isOpen={show}
            onClose={() => setShow(false)}
            isPhoneNumber={fieldToChange === 'phone'}
            isVerify={isVerify}
            setIsVerify={setIsVerify}
            inputValidationValue={inputValidationValue}
          />
        )}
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

export default CreateNewUser;
