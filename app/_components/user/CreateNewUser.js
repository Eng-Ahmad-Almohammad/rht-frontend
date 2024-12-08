'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import FormErrorField from '@/app/_components/FormErrorField';
import { createUserSchema } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import { addNewUser, GetPermissions, GetRanks } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import Loading from '@/app/_components/Loading';
/* eslint-disable camelcase */

const CreateNewUser = () => {
  const { t } = useTranslation(['translation']);
  const { i18n } = useTranslation();
  const locale = i18n.language;
  const tranValidation = createUserSchema(t);
  const [ranks, setRanks] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [formErrors, setFormErrors] = useState([]);
  const [active, setActive] = useState(true);
  const [isAdmin, setIsAdmin] = useState(true);
  const animatedComponents = makeAnimated();
  const validations = 'translation:';
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadingBTN, setLoadingBTN] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);

  // eslint-disable-next-line space-before-function-paren
  async function GetRanksData() {
    setLoading(true);
    const response = await GetRanks();

    if (response === null) {
      toast.error(t(`${validations}failedToFetchRanksData`));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return toast.error(t(`${validations}failedToFetchRanksData`));
      }
      if (status === 200) {
        setRanks(responseBody);
      } else if (status === 403) {
        toast.error(t(`${validations}youDoNotHavePermission`));
      } else {
        toast.error(t(`${validations}contactAdmin`));
      }
    }
    setLoading(false);
  }
  // eslint-disable-next-line space-before-function-paren
  async function GetPermissionsData() {
    setLoading(true);

    const response = await GetPermissions();
    if (response === null) {
      toast.error(t(`${validations}failedToFetchPermissionsData`));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return toast.error(t(`${validations}failedToFetchPermissionsData`));
      }
      if (status === 200) {
        setPermissions(responseBody);
      } else if (status === 403) {
        toast.error(t(`${validations}youDoNotHavePermission`));
      } else {
        toast.error(t(`${validations}contactAdmin`));
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    GetRanksData();
    GetPermissionsData();
  }, []);

  // eslint-disable-next-line space-before-function-paren
  async function CreateUser(e) {
    setFormErrors([]);
    e.preventDefault();
    setLoadingBTN(true);
    setBlockSubmit(true);
    const username = e.target.username.value;
    const full_name_ar = e.target.full_name_ar.value;
    const full_name_en = e.target.full_name_en.value;
    const military_rank = e.target.military_rank.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;
    const isAdmin = e.target.isAdmin.value;
    const isActive = e.target.isActive.value;
    const permissions = selectedPermissions;
    const phone_number = e.target.phone_number.value;

    const validatedFields = tranValidation.safeParse({
      military_rank: military_rank,
      username: username,
      full_name_ar: full_name_ar,
      full_name_en: full_name_en,
      email: email,
      password: password,
      confirmPassword: confirmPassword,
      isAdmin: isAdmin,
      isActive: isActive,
      permission: permissions,
      phone_number: phone_number
    });
    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoadingBTN(false);
      setBlockSubmit(false);
    } else {
      setFormErrors([]);
      const user = {
        username: username,
        password: password,
        full_name_ar: full_name_ar,
        full_name_en: full_name_en,
        phone_number: phone_number,
        military_rank_id: military_rank,
        is_active: isActive,
        is_admin: isAdmin,
        permissions_ids: permissions,
        email: email
      };
      const response = await addNewUser(user);
      if (response === null) {
        toast.error(t(`${validations}failedToFetchUser!`));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          // return signOut({ callbackUrl: '/login' });
          return toast.error(`${validations}signOut!`);
        }
        if (status === 201) {
          toast.success(t(`${validations}userHasBeenAddedSuccessfully`));
          setTimeout(() => {
            router.push('/users');
          }, 6000);
        } else if (status === 400) {
          setFormErrors(responseBody);
          setBlockSubmit(false);
        } else if (status === 403) {
          toast.error(t(`${validations}youDoNotHavePermission`));
        } else {
          toast.error(t(`${validations}contactAdmin`));
        }
      }
      setLoadingBTN(false);
    }
  }

  const options = permissions.map(perm => ({
    value: perm.id,
    label: locale === 'en' ? perm.name_en : perm.name_ar
  }));

  const handleChange = selected => {
    // Ensure selectedPermissions is always an array of strings
    setSelectedPermissions(
      selected ? selected.map(option => option.value) : []
    );
  };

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
          <span className="px-2">{t('createUserPageTittle')}</span>
        </div>
        <div className="bg-white col-start-1 col-span-12 rounded-md p-5">
          {loading === true ? (
            <div className="w-[60px] h-[60px]">
              <Loading w={'12px'} h={'12px'} />
            </div>
          ) : (
            <>
              <form
                id="AddUserForm"
                onSubmit={e => CreateUser(e)}
                className="grid grid-cols-2 gap-4 mb-6"
              >
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="username"
                  >
                    {t('username')}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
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
                    {t('userNameAr')} <span className="text-red-500">*</span>
                  </label>
                  <input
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
                    {t('userNameEn')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="full_name_en"
                    type="text"
                    name="full_name_en"
                  />
                  <FormErrorField error={formErrors?.full_name_en} />
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="military_rank"
                  >
                    {t('militaryRank')} <span className="text-red-500">*</span>
                  </label>
                  <select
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
                    htmlFor="phone_number"
                  >
                    {t('phoneNumber')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="phone_number"
                    type="text"
                    name="phone_number"
                  />
                  <FormErrorField error={formErrors?.phone_number} />
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="email"
                  >
                    {t('email')}
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="email"
                    type="text"
                    name="email"
                  />
                  <FormErrorField error={formErrors?.email} />
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="password"
                  >
                    {t('password')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="password"
                    type="password"
                    name="password"
                  />
                  <FormErrorField error={formErrors?.password} />
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="confirmPassword"
                  >
                    {t('confirmPassword')}{' '}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="mb-3 appearance-none block w-full bg-white text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                    id="confirmPassword"
                    type="Password"
                    name="confirmPassword"
                  />
                  <FormErrorField error={formErrors?.confirmPassword} />
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="isAdmin"
                  >
                    {t('isAdmin')} <span className="text-red-500">*</span>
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

                      <span className="ml-2 text-gray-700 px-2">
                        {t('yes')}
                      </span>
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
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="isActive"
                  >
                    {t('isActive')} <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="isActive"
                        value={active}
                        onChange={() => setActive(!active)}
                        defaultChecked={true}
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
                        value={active}
                        onChange={() => setActive(!active)}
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
                      {t('permission')} <span className="text-red-500">*</span>
                    </label>
                    <Select
                      name="permission"
                      closeMenuOnSelect={false}
                      components={animatedComponents}
                      isMulti
                      options={options}
                      placeholder={locale === 'en' ? 'Search' : 'بحث'}
                      onChange={handleChange}
                    />
                    {!isAdmin && formErrors?.permission && (
                      <FormErrorField error={formErrors?.permission} />
                    )}
                  </div>
                )}
              </form>
              <div className="w-full flex flex-row justify-between">
                <Link
                  href="#"
                  className="bg-primary-red p-3 text-white text-center rounded-md min-w-24 hover:bg-red-500 mx-5"
                  onClick={() => router.push('/users')}
                  disabled={loadingBTN || blockSubmit}
                >
                  {t('cancel')}
                </Link>
                <button
                  form="AddUserForm"
                  type="submit"
                  disabled={loadingBTN || blockSubmit}
                  className="text-center bg-primary-darkGreen min-w-[55px] text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
                >
                  {loadingBTN ? <Loading w={'12px'} h={'12px'} /> : t('create')}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CreateNewUser;
