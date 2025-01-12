'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import FormErrorField from '@/app/_components/FormErrorField';
import { editWrongChoice } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import {
  getUniversities,
  getWrongChoiceStudentById,
  getUniversityByFilteredMajor,
  updateStudentChoice
} from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import LoadingOverlay from '@/app/_components/loading-overlay';
/* eslint-disable camelcase */

const HandleWrongChoice = ({ id }) => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const tranValidation = editWrongChoice(t);
  const [universities, setUniversities] = useState([]);
  const [formErrors, setFormErrors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingBTN, setLoadingBTN] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  const [data, setData] = useState({});
  const [filteredData, setFilteredData] = useState({});

  const router = useRouter();
  const disabledFieldsClasses =
    'cursor-not-allowed mb-3 block w-full bg-gray-100 text-gray-500 border border-gray-300 rounded-md py-2 px-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400';

  // eslint-disable-next-line consistent-return
  const FetchDataUniversities = async () => {
    setLoading(true);
    const response = await getUniversities();
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setLoading(false);
        setUniversities(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  };

  // eslint-disable-next-line consistent-return
  const FetchFilteredMajorData = async university_id => {
    const response = await getUniversityByFilteredMajor(
      university_id,
      data?.accepted_student?.score,
      data?.accepted_student?.high_school_certificate?.id,
      data?.accepted_student?.gender?.id,
      data?.accepted_student?.religion?.id,
      data?.accepted_student?.original_gov?.id,
      data?.accepted_student?.id
    );
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setFilteredData(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  };

  // eslint-disable-next-line consistent-return
  const handleGetStudentInfo = async () => {
    setLoading(true);

    const response = await getWrongChoiceStudentById(id);
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setLoading(false);

        setData(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else if (status === 404) {
        toast.warn(t('studentNotFound'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    FetchDataUniversities();
    handleGetStudentInfo();
  }, []);

  async function handleWrongChoiceData(e) {
    e.preventDefault();
    setFormErrors([]);
    setLoadingBTN(true);
    setBlockSubmit(true);
    setLoading(true);
    const newAcceptedMajor = e.target.newAcceptedMajor.value;
    const newUniversity = e.target.newUniversity.value;

    const validatedFields = tranValidation.safeParse({
      newUniversity: newUniversity,
      newAcceptedMajor: newAcceptedMajor
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoadingBTN(false);
      setBlockSubmit(false);
      setLoading(false);
    } else {
      setFormErrors([]);

      const wrongChoice = { new_major_id: newAcceptedMajor };

      const response = await updateStudentChoice(id, wrongChoice);

      if (response === null) {
        toast.error(t('somethingWentWring'));
        setBlockSubmit(false);
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          return signOut({ callbackUrl: '/login' });
        }
        if (status === 200) {
          toast.success(t('settingsHaveBeenSavedSuccessfully'));
          setTimeout(() => {
            router.push('/wrong-choices');
          }, 2000);
        } else if (status === 400) {
          setFormErrors(responseBody);
          setBlockSubmit(false);
        } else if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
        } else {
          toast.error(t('contactAdmin'));
        }
      }
      setLoadingBTN(false);
    }
    return null;
  }
  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={locale === 'ar'}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <LoadingOverlay w={'160px'} h={'160px'} />
        </div>
      ) : (
        <div className="grid grid-cols-12 p-5 gap-4">
          <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
            <span>
              <Image src="/home.png" width={25} height={25} alt="logo" />
            </span>
            <span className="px-2">{t('handlingBadChoice')}</span>
          </div>
          <div className="bg-white col-start-1 col-span-12 rounded-md p-5">
            <>
              <form
                id="handlingBadChoice"
                onSubmit={e => handleWrongChoiceData(e)}
                className="grid gap-4 mb-6"
              >
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2 "
                      htmlFor="national_number"
                    >
                      {t('nationalNumber')}
                    </label>
                    <input
                      defaultValue={data?.accepted_student?.national_number}
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="national_number"
                      type="text"
                      name="national_number"
                    />
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="studentName"
                    >
                      {t('studentName')}
                    </label>
                    <input
                      disabled={true}
                      defaultValue={
                        locale === 'en'
                          ? data?.accepted_student?.full_name_en
                          : data?.accepted_student?.full_name_ar
                      }
                      className={disabledFieldsClasses}
                      id="studentName"
                      type="text"
                      name="studentName"
                    />
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="certificateType"
                    >
                      {t('certificateType')}
                    </label>
                    <input
                      defaultValue={
                        locale === 'en'
                          ? data?.accepted_student?.high_school_certificate
                              ?.name_en
                          : data?.accepted_student?.high_school_certificate
                              ?.name_ar
                      }
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="certificateType"
                      type="text"
                      name="certificateType"
                    />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="originGovernorate"
                    >
                      {t('originGovernorate')}
                    </label>
                    <input
                      defaultValue={
                        locale === 'en'
                          ? data?.accepted_student?.original_gov?.name_en
                          : data?.accepted_student?.original_gov?.name_ar
                      }
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="originGovernorate"
                      type="text"
                      name="originGovernorate"
                    />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="residenceGovernorate"
                    >
                      {t('residenceGovernorate')}
                    </label>
                    <input
                      defaultValue={
                        locale === 'en'
                          ? data?.accepted_student?.residant_gov?.name_en
                          : data?.accepted_student?.residant_gov?.name_ar
                      }
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="residenceGovernorate"
                      type="text"
                      name="residenceGovernorate"
                    />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="studentGPA"
                    >
                      {t('studentGPA')}
                    </label>
                    <input
                      defaultValue={data?.accepted_student?.score}
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="studentGPA"
                      type="text"
                      name="studentGPA"
                    />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="acceptedUniversity"
                    >
                      {t('acceptedUniversity')}
                    </label>
                    <input
                      defaultValue={
                        locale === 'ar'
                          ? data?.accepted_student?.university?.name_ar
                          : data?.accepted_student?.university?.name_en
                      }
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="acceptedUniversity"
                      type="text"
                      name="acceptedUniversity"
                    />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="acceptedSpecialization"
                    >
                      {t('acceptedSpecialization')}
                    </label>
                    <input
                      defaultValue={
                        locale === 'ar'
                          ? data?.accepted_student?.major?.name_ar
                          : data?.accepted_student?.major?.name_en
                      }
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="acceptedSpecialization"
                      type="text"
                      name="acceptedSpecialization"
                    />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="gender"
                    >
                      {t('gender')}
                    </label>
                    <input
                      defaultValue={
                        locale === 'ar'
                          ? data?.accepted_student?.gender?.name_ar
                          : data?.accepted_student?.gender?.name_en
                      }
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="gender"
                      type="text"
                      name="gender"
                    />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="religion"
                    >
                      {t('religion')}
                    </label>
                    <input
                      defaultValue={
                        locale === 'ar'
                          ? data?.accepted_student?.religion?.name_ar
                          : data?.accepted_student?.religion?.name_en
                      }
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="religion"
                      type="text"
                      name="religion"
                    />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="secondaryBranch"
                    >
                      {t('secondaryBranch')}
                    </label>
                    <input
                      defaultValue={
                        locale === 'ar'
                          ? data?.accepted_student?.high_school_certificate
                              ?.name_ar
                          : data?.accepted_student?.high_school_certificate
                              ?.name_en
                      }
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="secondaryBranch"
                      type="text"
                      name="secondaryBranch"
                    />
                  </div>
                </div>
                {/* DropDown */}

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="firstUniversity"
                    >
                      {t('firstOption')} <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={data?.choice_one?.university?.id || ''}
                      disabled={true}
                      id="firstUniversity"
                      name="firstUniversity"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                      <option value={data?.choice_one?.university?.id}>
                        {locale === 'en'
                          ? data?.choice_one?.university?.name_en
                          : data?.choice_one?.university?.name_ar}
                      </option>
                    </select>
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="firstMajor"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      value={data?.choice_one?.id || ''}
                      disabled={true}
                      id="firstMajor"
                      name="firstMajor"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                      <option value={data?.choice_one?.id}>
                        {locale === 'en'
                          ? data?.choice_one?.name_en
                          : data?.choice_one?.name_ar}
                      </option>
                    </select>
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="secondUniversity"
                    >
                      {t('secondOption')}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={data?.choice_two?.university?.id || ''}
                      disabled={true}
                      id="secondUniversity"
                      name="secondUniversity"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                      <option value={data?.choice_two?.university?.id}>
                        {locale === 'en'
                          ? data?.choice_two?.university?.name_en
                          : data?.choice_two?.university?.name_ar}
                      </option>
                    </select>
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="secondMajor"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      value={data?.choice_two?.id || ''}
                      disabled={true}
                      id="secondMajor"
                      name="secondMajor"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                      <option value={data?.choice_two?.id}>
                        {locale === 'en'
                          ? data?.choice_two?.name_en
                          : data?.choice_two?.name_ar}
                      </option>
                    </select>
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="thirdUniversity"
                    >
                      {t('thirdOption')} <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={data?.choice_three?.university?.id || ''}
                      disabled={true}
                      id="thirdUniversity"
                      name="thirdUniversity"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                      <option value={data?.choice_three?.university?.id}>
                        {locale === 'en'
                          ? data?.choice_three?.university?.name_en
                          : data?.choice_three?.university?.name_ar}
                      </option>
                    </select>
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="thirdMajor"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      value={data?.choice_three?.id || ''}
                      disabled={true}
                      id="thirdMajor"
                      name="thirdMajor"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                      <option value={data?.choice_three?.id}>
                        {locale === 'en'
                          ? data?.choice_three?.name_en
                          : data?.choice_three?.name_ar}
                      </option>
                    </select>
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="fourthUniversity"
                    >
                      {t('fourthOption')}{' '}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={data?.choice_four?.university?.id || ''}
                      disabled={true}
                      id="fourthUniversity"
                      name="fourthUniversity"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                      <option value={data?.choice_four?.university?.id}>
                        {locale === 'en'
                          ? data?.choice_four?.university?.name_en
                          : data?.choice_four?.university?.name_ar}
                      </option>
                    </select>
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="fourthMajor"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      disabled={true}
                      value={data?.choice_four?.id || ''}
                      id="fourthMajor"
                      name="fourthMajor"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                      <option value={data?.choice_four?.id}>
                        {locale === 'en'
                          ? data?.choice_four?.name_en
                          : data?.choice_four?.name_ar}
                      </option>
                    </select>
                  </div>

                  {/* Last Two DropDown */}
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="newUniversity"
                    >
                      {t('newMajor')}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="newUniversity"
                      onChange={e => {
                        FetchFilteredMajorData(e.target.value);
                      }}
                      defaultValue=""
                      name="newUniversity"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                      {universities?.map(option => (
                        <option key={option.id} value={option.id}>
                          {locale === 'en' ? option.name_en : option.name_ar}
                        </option>
                      ))}
                    </select>
                    <FormErrorField error={formErrors?.newUniversity} />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="newAcceptedMajor"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      id="newAcceptedMajor"
                      name="newAcceptedMajor"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                      {Array.isArray(filteredData) &&
                        filteredData?.map(option => (
                          <option key={option?.id} value={option?.id}>
                            {locale === 'en'
                              ? option?.name_en
                              : option?.name_ar}
                          </option>
                        ))}
                    </select>
                    <FormErrorField error={formErrors?.newAcceptedMajor} />
                  </div>
                </div>
              </form>

              <div className="w-full flex flex-row justify-between">
                <Link
                  href="/wrong-choices"
                  className="bg-primary-red p-3 text-white text-center rounded-md min-w-24 hover:bg-red-500 mx-5 "
                >
                  {t('cancel')}
                </Link>
                <button
                  form="handlingBadChoice"
                  type="submit"
                  disabled={loadingBTN || blockSubmit}
                  className={`flex items-center justify-center text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen ${loadingBTN || blockSubmit ? 'cursor-not-allowed' : ''}`}
                >
                  {t('save')}
                </button>
              </div>
            </>
          </div>
        </div>
      )}
    </>
  );
};

export default HandleWrongChoice;
