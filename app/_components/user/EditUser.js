'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import FormErrorField from '@/app/_components/FormErrorField';
import {
  updateUserSchema,
  fullNameArSchema,
  fullNameEnSchema,
  military_rank
} from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import {
  GetCurrentUserData,
  GetPermissions,
  GetRanks,
  updateUser,
  validateUniqueness,
  verifyUserContact
} from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';
import { signOut } from 'next-auth/react';
// import { Tooltip as ReactTooltip } from 'react-tooltip';
import Tooltip from '@/app/_components/Tooltip';
import VerificationModal from './VerificationModal';

const EditUser = ({ id }) => {
  const { t } = useTranslation(['translation']);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const tranValidation = updateUserSchema(t);
  const [active, setActive] = useState(true);
  const [ranks, setRanks] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [formErrors, setFormErrors] = useState({
    username: null,
    phone_number: null,
    email: null
  });
  const [data, setData] = useState({});
  const [isAdmin, setIsAdmin] = useState(null);
  const animatedComponents = makeAnimated();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [filters, setFilters] = useState([]);
  const [debouncedValue, setDebouncedValue] = useState(filters);
  const [emailValue, setEmailValue] = useState('');
  const [userNameValue, setUserNameValue] = useState('');
  const [phoneValue, setPhoneValue] = useState('');

  const [isVerify, setIsVerify] = useState({
    mobileNum: true,
    email: true
  });

  const [verifyButton, setVerifyButton] = useState({
    mobileNum: true,
    email: true
  });

  const [inputValidationValue, setInputValidationValue] = useState({
    email: '',
    mobileNum: ''
  });

  const [show, setShow] = useState(false);
  const [fieldToChange, setFieldToChange] = useState('');

  // eslint-disable-next-line space-before-function-paren
  async function GetRanksData() {
    setLoading(true);
    const response = await GetRanks();

    if (response === null) {
      toast.error(t('failedToFetchRanksData'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return toast.error(t('failedToFetchRanksData'));
      }
      if (status === 200) {
        setRanks(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
      setLoading(false);
    }
  }
  // eslint-disable-next-line space-before-function-paren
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
      setLoading(false);
    }
  }
  async function FetchUserData() {
    setLoading(true);
    const response = await GetCurrentUserData(id);
    if (response === null) {
      toast.error(t('failedToFetchPermissionsData'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return toast.error(t('failedToFetchPermissionsData'));
      }
      if (status === 200) {
        setData(responseBody);
        setPhoneValue(responseBody.phone_number);
        setUserNameValue(responseBody.username);
        setEmailValue(responseBody.email);
        setIsAdmin(responseBody.is_admin);
        setActive(responseBody.is_active);
        const perms = responseBody.permissions.map(perm => perm.id);
        setSelectedPermissions(perms);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
      setLoading(false);
    }
  }

  useEffect(() => {
    GetRanksData();
    GetPermissionsData();
    FetchUserData();
  }, []);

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

  // eslint-disable-next-line space-before-function-paren
  async function EditUser(e) {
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
    const isActive = e.target.isActive.value;
    const permissions = selectedPermissions;
    const phone_number = e.target.phone_number.value;

    const validatedFields = tranValidation.safeParse({
      military_rank: military_rank,
      username: username,
      full_name_ar: full_name_ar,
      full_name_en: full_name_en,
      isAdmin: isAdmin,
      isActive: isActive,
      permission: permissions,
      phone_number: phone_number
    });
    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoading(false);
      setBlockSubmit(false);
    } else {
      setFormErrors([]);
      // eslint-disable-next-line prefer-const
      let user = {
        username: username,
        full_name_ar: full_name_ar,
        full_name_en: full_name_en,
        phone_number: phone_number,
        military_rank_id: military_rank,
        is_active: isActive,
        is_admin: isAdmin,
        permissions_ids: permissions,
        email: email
      };
      const response = await updateUser(id, user);
      if (response === null) {
        setLoading(false);
        toast.error(t('failedToUpdateUser'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          setLoading(false);
          return signOut();
        }
        if (status === 200) {
          toast.success(t('userHasBeenUpdatedSuccessfully'));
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

  const options = permissions.map(perm => ({
    value: perm.id,
    label: locale === 'en' ? perm.name_en : perm.name_ar
  }));

  async function fetchValidateUniqueness(field, value) {
    const requestBody = {
      [field]: value
    };
    if (field === 'username') {
      if (value === userNameValue) {
        setFormErrors(pre => ({ ...pre, username: null }));
        return null;
      } else {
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
      }
    } else if (field === 'email') {
      setInputValidationValue(pre => ({
        ...pre,
        email: value
      }));

      setIsVerify(pre => ({
        ...pre,
        email: false
      }));

      if (value === emailValue) {
        setFormErrors(pre => ({ ...pre, email: null }));
        setIsVerify(pre => ({
          ...pre,
          email: true
        }));
        return null;
      } else {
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
      }
    } else if (field === 'phone_number') {
      setInputValidationValue(pre => ({
        ...pre,
        mobileNum: value
      }));

      setIsVerify(pre => ({
        ...pre,
        mobileNum: false
      }));

      if (value === phoneValue) {
        setFormErrors(pre => ({ ...pre, phone_number: null }));
        setIsVerify(pre => ({
          ...pre,
          mobileNum: true
        }));
        return null;
      } else {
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
    }
    return requestBody;
  }
  const handleChange = selected => {
    const updatedPermissions = selected?.map(option => ({
      id: option.value,
      ...(locale === 'ar'
        ? { name_ar: option.label }
        : { name_en: option.label })
    }));
    setData(prevData => ({
      ...prevData,
      permissions: updatedPermissions
    }));
    setSelectedPermissions(updatedPermissions.map(perm => perm.id));
    setFormErrors(prevData => {
      // eslint-disable-next-line no-unused-vars
      const { permission, ...rest } = prevData;
      return rest;
    });
  };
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
  async function handleVerifyMobile() {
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
          <span className="px-2">{t('editUser')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-5">
          {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
          <>
            <form
              id="EditUserForm"
              onSubmit={e => EditUser(e)}
              className="grid grid-cols-2 gap-4 mb-6"
            >
              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="military_rank"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('militaryRank')}{' '}
                    <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-4"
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
                  id="military_rank"
                  name="military_rank"
                  className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                  defaultValue={data.name_ar}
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
                    {t('username')} <span className="text-red-500"> * </span>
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
                  onBlur={e =>
                    fetchValidateUniqueness('username', e.target.value)
                  }
                  id="username"
                  type="text"
                  name="username"
                  defaultValue={data.username}
                />
                <FormErrorField error={formErrors?.username} />
              </div>
              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="full_name_ar"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('userNameAr')} <span className="text-red-500"> * </span>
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
                  defaultValue={data.full_name_ar}
                />
                <FormErrorField error={formErrors?.full_name_ar} />
              </div>
              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="full_name_en"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('userNameEn')} <span className="text-red-500"> * </span>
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
                  defaultValue={data.full_name_en}
                />
                <FormErrorField error={formErrors?.full_name_en} />
              </div>

              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="phone_number"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('phoneNumber')} <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-5"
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
                    id="phone_number"
                    onBlur={e =>
                      fetchValidateUniqueness('phone_number', e.target.value)
                    }
                    type="text"
                    name="phone_number"
                    defaultValue={data.phone_number}
                  />
                  <button
                    disabled={
                      verifyButton.mobileNum ||
                      inputValidationValue.mobileNum === phoneValue ||
                      isVerify.mobileNum === true
                    }
                    type="button"
                    onClick={() => {
                      handleVerifyMobile();
                      setFieldToChange('phone');
                      setShow(true);
                    }}
                    className={`p-3 rounded-md w-full md:w-auto ${
                      verifyButton.mobileNum ||
                      inputValidationValue.mobileNum === phoneValue ||
                      isVerify.mobileNum === true
                        ? 'bg-[#a5b99d] cursor-not-allowed text-white'
                        : 'bg-primary-darkGreen text-white hover:bg-primary-hoverDarkGreen'
                    }`}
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
                      id="my-tooltip-6"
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
                    id="email"
                    onBlur={e =>
                      fetchValidateUniqueness('email', e.target.value)
                    }
                    type="text"
                    name="email"
                    defaultValue={data.email}
                  />
                  <button
                    disabled={
                      verifyButton.email ||
                      inputValidationValue.email === emailValue ||
                      isVerify.email === true
                    }
                    type="button"
                    onClick={() => {
                      handleVerifyEmail();

                      setFieldToChange('email');
                      setShow(true);
                    }}
                    className={`p-3 rounded-md w-full md:w-auto ${
                      verifyButton.email ||
                      inputValidationValue.email === emailValue ||
                      isVerify.email === true
                        ? 'bg-[#a5b99d] cursor-not-allowed text-white'
                        : 'bg-primary-darkGreen text-white hover:bg-primary-hoverDarkGreen'
                    }`}
                  >
                    {t('verifyFromEmail')}
                  </button>
                </div>
                <FormErrorField error={formErrors?.email} />
              </div>
              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block tracking-wide text-primary-darkGreen font-bold mb-2"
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
                          ? 'اختر نعم إذا كان يجب أن يكون لهذا المستخدم صلاحيات المسؤول.'
                          : 'Select Yes if this user should have admin privileges.',
                        locale === 'ar'
                          ? 'المسؤولون يمكنهم إدارة المستخدمين والإعدادات. اختر لا للمستخدمين العاديين.'
                          : 'Admins can manage users and settings. Choose No for regular users.',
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
                      value="true"
                      checked={isAdmin === true}
                      onChange={() => setIsAdmin(true)}
                      className="form-radio text-primary-darkGreen"
                    />
                    <span className="ml-2 text-gray-700 px-2">{t('yes')}</span>
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="isAdmin"
                      value="false"
                      checked={isAdmin === false}
                      onChange={() => {
                        setSelectedPermissions([]);
                        setIsAdmin(false);
                      }}
                      className="form-radio text-primary-darkGreen"
                    />
                    <span className="ml-2 text-gray-700 px-2">{t('no')}</span>
                  </label>
                </div>
                <FormErrorField error={formErrors?.isAdmin} />
              </div>
              <div className="col-span-1 px-3 mb-4">
                <label
                  className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                  htmlFor="isActive"
                >
                  <span className="flex flex-row gap-1 items-center">
                    {t('isActive')}
                    <span className="text-red-500"> * </span>
                    <Tooltip
                      id="my-tooltip-9"
                      place="bottom"
                      content={[
                        locale === 'ar'
                          ? 'اختر نعم لتحديد المستخدم كنشط أو لا لتعطيله.'
                          : 'Select Yes to mark the user as active or No to deactivate them.',
                        locale === 'ar'
                          ? 'المستخدمون النشطون لديهم وصول إلى حساباتهم. يتم تقييد المستخدمين غير النشطين.'
                          : 'Active users have access to their accounts. Inactive users are restricted.',
                        locale === 'ar'
                          ? 'استخدم هذا الخيار للتحكم في حالة حساب المستخدم.'
                          : 'Use this option to control the users account status.'
                      ]}
                    />
                  </span>
                </label>
                <div className="flex items-center space-x-4">
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="isActive"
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
                      name="isActive"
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
                <FormErrorField error={formErrors?.isActive} />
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
                        id="my-tooltip-7"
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
                    placeholder={t('permission')}
                    onChange={handleChange}
                    value={data.permissions?.map(permission => ({
                      value: permission.id,
                      label:
                        locale === 'en'
                          ? permission.name_en
                          : permission.name_ar
                    }))}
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
                variation="dangerous"
                url="/users"
                disabled={loading || blockSubmit}
              >
                {t('cancel')}
              </Button>
              <Button
                btnType="button"
                form="EditUserForm"
                type="submit"
                disabled={
                  loading ||
                  blockSubmit ||
                  isVerify.email === false ||
                  isVerify.mobileNum === false
                }
              >
                {t('save')}
              </Button>
            </div>
          </>
        </div>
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
    </>
  );
};

export default EditUser;
