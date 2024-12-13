/* eslint-disable no-unused-vars */
'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import FormErrorField from '@/app/_components/FormErrorField';
import { createUserSchema } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import {
  addNewUser,
  getAcceptedStudentByNationalId,
  getMajors,
  getUniversities
} from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import Loading from '@/app/_components/Loading';
import { signOut } from 'next-auth/react';
/* eslint-disable camelcase */

const CreateNewObjectedStudent = () => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const tranValidation = createUserSchema(t);
  const [universities, setUniversities] = useState([]);
  const [major, setMajor] = useState([]);
  const [formErrors, setFormErrors] = useState([]);
  const validations = 'translation:';
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [loadingBTN, setLoadingBTN] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  const [studentData, setStudentData] = useState({});
  const [firstUniversity, setFirstUniversity] = useState('');
  const [firstMajor, setFirstMajor] = useState([]);

  const [secondUniversity, setSecondUniversity] = useState('');
  const [secondMajor, setSecondMajor] = useState('');

  const [thirdUniversity, setThirdUniversity] = useState('');
  const [thirdMajor, setThirdMajor] = useState('');

  const [fourthUniversity, setFourthUniversity] = useState('');
  const [fourthMajor, setFourthMajor] = useState('');
  const disabledFieldsClasses =
    'cursor-not-allowed mb-3 block w-full bg-gray-100 text-gray-500 border border-gray-300 rounded-md py-2 px-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400';

  // eslint-disable-next-line consistent-return
  const FetchDataUniversities = async () => {
    const response = await getUniversities();
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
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
  const fetchMajorsData = async (university_id, uniqueKey) => {
    const response = await getMajors(university_id);
    console.log(response);
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      } else if (status === 200) {
        if (uniqueKey === 'firstUniversity') {
          setFirstMajor(responseBody);
        } else if (uniqueKey === 'secondUniversity') {
          setSecondMajor(responseBody);
        } else if (uniqueKey === 'thirdUniversity') {
          setThirdMajor(responseBody);
        } else {
          setFourthMajor(responseBody);
        }
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };

  // eslint-disable-next-line consistent-return
  const handleGetStudentInfo = async studentId => {
    const response = await getAcceptedStudentByNationalId(studentId);
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        if (responseBody.count === 0) {
          toast.warn(t('studentNotFound'));
        } else {
          setStudentData(responseBody.results[0]);
        }
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else if (status === 404) {
        toast.warn(t('studentNotFound'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };

  useEffect(() => {
    FetchDataUniversities();
    // FetchMajorsData();
  }, []);

  // eslint-disable-next-line space-before-function-paren
  async function CreateObjectorUser(e) {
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
      {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <Loading w={'160px'} h={'160px'} />
        </div>
      ) : (
        <div className="grid grid-cols-12 p-5 gap-4">
          <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
            <span>
              <Image src="/home.png" width={25} height={25} alt="logo" />
            </span>
            <span className="px-2">{t('addObjector')}</span>
          </div>
          <div className="bg-white col-start-1 col-span-12 rounded-md p-5">
            <>
              <form
                id="AddObjectorForm"
                onSubmit={e => CreateObjectorUser(e)}
                className="grid gap-4 mb-6"
              >
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2 "
                      htmlFor="nationalNumber"
                    >
                      {t('nationalNumber')}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      className="mb-3 appearance-none block w-full text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                      id="nationalNumber"
                      type="text"
                      name="nationalNumber"
                      onBlur={e => handleGetStudentInfo(e.target.value)}
                    />
                    <FormErrorField error={formErrors?.nationalNumber} />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="studentNameAr"
                    >
                      {t('userNameAr')}
                    </label>
                    <input
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="studentNameAr"
                      type="text"
                      name="studentNameAr"
                      value={studentData?.full_name_ar}
                    />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="studentNameEn"
                    >
                      {t('userNameEn')}
                    </label>
                    <input
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="studentNameEn"
                      type="text"
                      name="studentNameEn"
                      value={studentData?.full_name_en}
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
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="certificateType"
                      type="text"
                      name="certificateType"
                      value={
                        i18n.language === 'ar'
                          ? studentData?.certificate_type?.name_ar
                          : studentData?.certificate_type?.name_en
                      }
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
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="originGovernorate"
                      type="text"
                      name="originGovernorate"
                      value={
                        i18n.language === 'ar'
                          ? studentData?.original_gov?.name_ar
                          : studentData?.original_gov?.name_en
                      }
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
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="residenceGovernorate"
                      type="text"
                      name="residenceGovernorate"
                      value={
                        i18n.language === 'ar'
                          ? studentData?.residant_gov?.name_ar
                          : studentData?.residant_gov?.name_en
                      }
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
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="studentGPA"
                      type="text"
                      name="studentGPA"
                      value={studentData?.score}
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
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="acceptedUniversity"
                      type="text"
                      name="acceptedUniversity"
                      value={
                        i18n.language === 'ar'
                          ? studentData?.university?.name_ar
                          : studentData?.university?.name_en
                      }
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
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="acceptedSpecialization"
                      type="text"
                      name="acceptedSpecialization"
                      value={
                        i18n.language === 'ar'
                          ? studentData?.major?.name_ar
                          : studentData?.major?.name_en
                      }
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
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="gender"
                      type="text"
                      name="gender"
                      value={
                        i18n.language === 'ar'
                          ? studentData?.gender?.name_ar
                          : studentData?.gender?.name_en
                      }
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
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="religion"
                      type="text"
                      name="religion"
                      value={
                        i18n.language === 'ar'
                          ? studentData?.religion?.name_ar
                          : studentData?.religion?.name_en
                      }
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
                      disabled={true}
                      className={disabledFieldsClasses}
                      id="secondaryBranch"
                      type="text"
                      name="secondaryBranch"
                      value={
                        i18n.language === 'ar'
                          ? studentData?.high_school_certificate?.name_ar
                          : studentData?.high_school_certificate?.name_en
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="firstUniversity"
                    >
                      {t('firstOption')}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="firstUniversity"
                      name="firstUniversity"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue=""
                      onChange={e => {
                        setFirstUniversity(e.target.value);
                        fetchMajorsData(e.target.value, 'firstUniversity');
                      }}
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                      {universities.map((option, i) => (
                        <option key={option.id} value={option.id}>
                          {locale === 'en' ? option.name_en : option.name_ar}
                        </option>
                      ))}
                    </select>
                    <FormErrorField error={formErrors?.firstUniversity} />
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="firstMajor"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      id="firstMajor"
                      name="firstMajor"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      value={firstMajor}
                      onChange={e => setFirstMajor(e.target.value)}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                      {firstMajor &&
                        firstMajor.map(option => (
                          <option key={option.id} value={option.id}>
                            {locale === 'en' ? option.name_en : option.name_ar}
                          </option>
                        ))}
                    </select>
                    <FormErrorField error={formErrors?.firstMajor} />
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="secondOption"
                    >
                      {t('secondOption')}{' '}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="secondUniversity"
                      name="secondUniversity"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue=""
                      onChange={e => {
                        setSecondUniversity(e.target.value);
                        fetchMajorsData(e.target.value, 'secondUniversity');
                      }}
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                      {universities.map(option => (
                        <option key={option.id} value={option.id}>
                          {locale === 'en' ? option.name_en : option.name_ar}
                        </option>
                      ))}
                    </select>
                    <FormErrorField error={formErrors?.secondUniversity} />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="secondOption"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      id="secondMajor"
                      name="secondMajor"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue=""
                      onChange={e => setSecondMajor(e.target.value)}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                      {secondMajor &&
                        secondMajor.map(option => (
                          <option key={option.id} value={option.university}>
                            {locale === 'en' ? option.name_en : option.name_ar}
                          </option>
                        ))}
                    </select>
                    <FormErrorField error={formErrors?.secondMajor} />
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="thirdOption"
                    >
                      {t('thirdOption')}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="thirdUniversity"
                      name="thirdUniversity"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue=""
                      onChange={e => {
                        setThirdUniversity(e.target.value);
                        fetchMajorsData(e.target.value, 'thirdUniversity');
                      }}
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                      {universities.map(option => (
                        <option key={option.id} value={option.id}>
                          {locale === 'en' ? option.name_en : option.name_ar}
                        </option>
                      ))}
                    </select>
                    <FormErrorField error={formErrors?.thirdUniversity} />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="thirdOption"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      id="thirdMajor"
                      name="thirdMajor"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue=""
                      onChange={e => setThirdMajor(e.target.value)}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                      {thirdMajor &&
                        thirdMajor.map(option => (
                          <option key={option.id} value={option.id}>
                            {locale === 'en' ? option.name_en : option.name_ar}
                          </option>
                        ))}
                    </select>
                    <FormErrorField error={formErrors?.thirdMajor} />
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="fourthOption"
                    >
                      {t('fourthOption')}{' '}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="fourthUniversity"
                      name="fourthUniversity"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue=""
                      onChange={e => {
                        setFourthUniversity(e.target.value);
                        fetchMajorsData(e.target.value, 'fourthUniversity');
                      }}
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                      {universities.map(option => (
                        <option key={option.id} value={option.id}>
                          {locale === 'en' ? option.name_en : option.name_ar}
                        </option>
                      ))}
                    </select>
                    <FormErrorField error={formErrors?.fourthUniversity} />
                  </div>
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="fourthOption"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      id="thirdMajor"
                      name="thirdMajor"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue=""
                      onChange={e => setFourthMajor(e.target.value)}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                      {fourthMajor &&
                        fourthMajor.map(option => (
                          <option key={option.id} value={option.id}>
                            {locale === 'en' ? option.name_en : option.name_ar}
                          </option>
                        ))}
                    </select>
                    <FormErrorField error={formErrors?.thirdMajor} />
                  </div>
                </div>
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
                  form="AddObjectorForm"
                  type="submit"
                  disabled={loadingBTN || blockSubmit}
                  className="text-center bg-primary-darkGreen min-w-[55px] text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
                >
                  {loadingBTN ? <Loading w={'12px'} h={'12px'} /> : t('create')}
                </button>
              </div>
            </>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateNewObjectedStudent;
