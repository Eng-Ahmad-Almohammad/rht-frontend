/* eslint-disable no-unused-vars */
'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import FormErrorField from '@/app/_components/FormErrorField';
import { objectedStudentSchema } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import {
  addObjectedStudent,
  getAcceptedStudentByNationalId,
  getMajors,
  getObjectedStudentsByNationalNumber,
  getUniversities
} from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';
/* eslint-disable camelcase */

const CreateNewObjectedStudent = () => {
  const { t, i18n } = useTranslation(['translation']);
  const locale = i18n.language;
  const tranValidation = objectedStudentSchema(t);
  const [universities, setUniversities] = useState([]);
  const [formErrors, setFormErrors] = useState([]);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [blockSubmit, setBlockSubmit] = useState(false);
  const [studentData, setStudentData] = useState({});
  const [firstMajor, setFirstMajor] = useState();
  const [secondMajor, setSecondMajor] = useState();
  const [thirdMajor, setThirdMajor] = useState();
  const [fourthMajor, setFourthMajor] = useState();
  const [acceptedMajor, setAcceptedMajor] = useState();
  const [disabledUniversity, setDisabledUniversity] = useState(true);

  const [selectedFirstMajor, setSelectedFirstMajor] = useState('');
  const [selectedSecondMajor, setSelectedSecondMajor] = useState('');
  const [selectedThirdMajor, setSelectedThirdMajor] = useState('');
  const [selectedFourthMajor, setSelectedFourthMajor] = useState('');
  const [selectedAcceptedMajor, setSelectedAcceptedMajor] = useState('');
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
  const fetchMajorsData = async (university_id, uniqueKey, studentData) => {
    const response = await getMajors(
      university_id,
      studentData?.score,
      studentData?.high_school_certificate.id,
      studentData?.gender.id,
      studentData?.religion.id
    );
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
        } else if (uniqueKey === 'fourthUniversity') {
          setFourthMajor(responseBody);
        } else {
          setAcceptedMajor(responseBody);
        }
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  };

  // eslint-disable-next-line consistent-return
  const handleGetStudentInfo = async studentId => {
    setStudentData({});
    if (studentId) {
      const [objectedResponse, acceptedResponse] = await Promise.all([
        getObjectedStudentsByNationalNumber(studentId, locale),
        getAcceptedStudentByNationalId(studentId)
      ]);

      // Combine responses into an array for unified processing
      const responses = [objectedResponse, acceptedResponse];

      // Iterate over responses and handle them
      responses.forEach((response, index) => {
        if (response === null) {
          toast.error(t('somethingWentWring'));
          return;
        }

        const { status, responseBody } = response;

        if (status === 401) {
          // eslint-disable-next-line consistent-return
          return signOut({ callbackUrl: '/login' });
        }

        if (status === 200) {
          if (index === 0) {
            if (responseBody.count !== 0) {
              toast.warn(t('studentIsAlreadyObjected'));
            }
          }
          if (index === 1) {
            if (responseBody.count === 0) {
              toast.warn(t('studentNotFound'));
            } else if (
              responseBody.results[0].application_status === 'reject'
            ) {
              toast.warn(t('studentIsNotAccepted'));
            } else {
              setStudentData(responseBody.results[0]);
            }
          }
        } else if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
        } else {
          toast.error(t('contactAdmin'));
        }
      });
    } else {
      setDisabledUniversity(true);
    }
    const selects = document.getElementsByTagName('select');
    for (const select of selects) {
      select.value = select.options[0].value;
    }
    setAcceptedMajor('');
    setFirstMajor('');
    setSecondMajor('');
    setThirdMajor('');
    setFourthMajor('');
    setLoading(false);
  };

  useEffect(() => {
    FetchDataUniversities();
  }, []);

  // eslint-disable-next-line space-before-function-paren
  async function CreateObjectorUser(e) {
    setFormErrors([]);
    e.preventDefault();
    setLoading(true);
    setBlockSubmit(true);
    const national_number = e.target.nationalNumber.value;
    const choice_one_id = selectedFirstMajor;
    const choice_two_id = selectedSecondMajor;
    const choice_three_id = selectedThirdMajor;
    const choice_four_id = selectedFourthMajor;
    const accepted_major_id = selectedAcceptedMajor;

    const validatedFields = tranValidation.safeParse({
      national_number,
      choice_one_id,
      choice_two_id,
      choice_three_id,
      choice_four_id,
      accepted_major_id
    });
    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoading(false);
      setBlockSubmit(false);
    } else {
      setFormErrors([]);

      const response = await addObjectedStudent(
        {
          national_number,
          choice_one_id,
          choice_two_id,
          choice_three_id,
          choice_four_id,
          accepted_major_id
        },
        locale
      );
      if (response === null) {
        toast.error(t('somethingWentWring'));
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          return signOut({ callbackUrl: '/login' });
        }
        if (status === 201) {
          toast.success(t('objectedHasBeenAddedSuccessfully'));
          setTimeout(() => {
            router.push('/objected-students');
            setLoading(false);
          }, 3000);
        } else if (status === 400) {
          setFormErrors(responseBody);
          setBlockSubmit(false);
          setLoading(false);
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
      {loading && <LoadingOverlay w={'160px'} h={'160px'} />}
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
                    onBlur={e => {
                      setDisabledUniversity(false);
                      setLoading(true);
                      handleGetStudentInfo(e.target.value);
                    }}
                  />
                  <FormErrorField error={formErrors?.national_number} />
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
                    value={studentData?.full_name_ar || ''}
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
                    value={studentData?.full_name_en || ''}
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
                        ? studentData?.certificate_type?.name_ar || ''
                        : studentData?.certificate_type?.name_en || ''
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
                        ? studentData?.original_gov?.name_ar || ''
                        : studentData?.original_gov?.name_en || ''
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
                        ? studentData?.residant_gov?.name_ar || ''
                        : studentData?.residant_gov?.name_en || ''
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
                    value={studentData?.score || ''}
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
                        ? studentData?.gender?.name_ar || ''
                        : studentData?.gender?.name_en || ''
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
                        ? studentData?.religion?.name_ar || ''
                        : studentData?.religion?.name_en || ''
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
                        ? studentData?.high_school_certificate?.name_ar || ''
                        : studentData?.high_school_certificate?.name_en || ''
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="acceptedUniversity"
                  >
                    {t('acceptedUniversity')}{' '}
                    <span className="text-red-500">*</span>
                  </label>
                  <select
                    disabled={disabledUniversity}
                    id="acceptedUniversity"
                    name="acceptedUniversity"
                    className={`${!disabledUniversity ? 'block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => {
                      setLoading(true);
                      fetchMajorsData(
                        e.target.value,
                        'acceptedUniversity',
                        studentData
                      );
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
                  <FormErrorField error={formErrors?.accepted_major_id} />
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="acceptedSpecialization"
                  >
                    <span className="text-transparent">*</span>
                  </label>
                  <select
                    disabled={!acceptedMajor}
                    id="acceptedSpecialization"
                    name="acceptedSpecialization"
                    className={`${acceptedMajor ? 'w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => setSelectedAcceptedMajor(e.target.value)}
                  >
                    <option value="" disabled>
                      -- {t('selectMajor')} --
                    </option>
                    {acceptedMajor &&
                      acceptedMajor.map(option => (
                        <option key={option.id} value={option.id}>
                          {locale === 'en' ? option.name_en : option.name_ar}
                        </option>
                      ))}
                  </select>
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="firstUniversity"
                  >
                    {t('firstOption')} <span className="text-red-500">*</span>
                  </label>
                  <select
                    disabled={disabledUniversity}
                    id="firstUniversity"
                    name="firstUniversity"
                    className={`${!disabledUniversity ? 'block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => {
                      setLoading(true);
                      fetchMajorsData(
                        e.target.value,
                        'firstUniversity',
                        studentData
                      );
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
                  <FormErrorField error={formErrors?.choice_one_id} />
                </div>

                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="firstMajor"
                  >
                    <span className="text-transparent">*</span>
                  </label>
                  <select
                    disabled={!firstMajor}
                    id="firstMajor"
                    name="firstMajor"
                    className={`${firstMajor ? 'w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => setSelectedFirstMajor(e.target.value)}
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
                </div>

                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="secondUniversity"
                  >
                    {t('secondOption')} <span className="text-red-500">*</span>
                  </label>
                  <select
                    disabled={disabledUniversity}
                    id="secondUniversity"
                    name="secondUniversity"
                    className={`${!disabledUniversity ? 'block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => {
                      setLoading(true);
                      fetchMajorsData(
                        e.target.value,
                        'secondUniversity',
                        studentData
                      );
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
                  <FormErrorField error={formErrors?.choice_two_id} />
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="secondMajor"
                  >
                    <span className="text-transparent">*</span>
                  </label>
                  <select
                    disabled={!secondMajor}
                    id="secondMajor"
                    name="secondMajor"
                    className={`${secondMajor ? 'w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => setSelectedSecondMajor(e.target.value)}
                  >
                    <option value="" disabled>
                      -- {t('selectMajor')} --
                    </option>
                    {secondMajor &&
                      secondMajor.map(option => (
                        <option key={option.id} value={option.id}>
                          {locale === 'en' ? option.name_en : option.name_ar}
                        </option>
                      ))}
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
                    disabled={disabledUniversity}
                    id="thirdUniversity"
                    name="thirdUniversity"
                    className={`${!disabledUniversity ? 'block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => {
                      setLoading(true);
                      fetchMajorsData(
                        e.target.value,
                        'thirdUniversity',
                        studentData
                      );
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
                  <FormErrorField error={formErrors?.choice_three_id} />
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="thirdOption"
                  >
                    <span className="text-transparent">*</span>
                  </label>
                  <select
                    disabled={!thirdMajor}
                    id="thirdMajor"
                    name="thirdMajor"
                    className={`${thirdMajor ? 'w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => setSelectedThirdMajor(e.target.value)}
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
                </div>

                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="fourthUniversity"
                  >
                    {t('fourthOption')} <span className="text-red-500">*</span>
                  </label>
                  <select
                    disabled={disabledUniversity}
                    id="fourthUniversity"
                    name="fourthUniversity"
                    className={`${!disabledUniversity ? 'block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => {
                      setLoading(true);
                      fetchMajorsData(
                        e.target.value,
                        'fourthUniversity',
                        studentData
                      );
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
                  <FormErrorField error={formErrors?.choice_four_id} />
                </div>
                <div className="col-span-1 px-3 mb-4">
                  <label
                    className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                    htmlFor="fourthMajor"
                  >
                    <span className="text-transparent">*</span>
                  </label>
                  <select
                    disabled={!fourthMajor}
                    id="fourthMajor"
                    name="fourthMajor"
                    className={`${fourthMajor ? 'w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm' : `${disabledFieldsClasses} h-[45px] `} `}
                    defaultValue=""
                    onChange={e => setSelectedFourthMajor(e.target.value)}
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
                </div>
              </div>
            </form>

            <div className="w-full flex flex-row justify-between">
              <Button
                btnType="link"
                variation="dangerous"
                url="/objected-students"
              >
                {t('cancel')}
              </Button>
              <Button
                btnType="button"
                form="AddObjectorForm"
                type="submit"
                disabled={loading || blockSubmit}
                className={`flex items-center justify-center text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen ${loading || blockSubmit ? 'cursor-not-allowed' : ''}`}
              >
                {t('create')}
              </Button>
            </div>
          </>
        </div>
      </div>
    </>
  );
};

export default CreateNewObjectedStudent;
