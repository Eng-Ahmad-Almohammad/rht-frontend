/* eslint-disable no-unused-vars */
'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import FormErrorField from '@/app/_components/FormErrorField';
import { editWrongChoice } from '@/lib/zod';
import { useTranslation } from 'react-i18next';
import { updateObjectedStudent, getUniversities } from '@/lib/actions';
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
  const router = useRouter();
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
  // const handleGetStudentInfo = async () => {
  //   const response = await getObjectedStudentById(id);
  //   if (response === null) {
  //     toast.error(t('somethingWentWring'));
  //   } else {
  //     const { status, responseBody } = response;
  //     if (status === 401) {
  //       return signOut({ callbackUrl: '/login' });
  //     }
  //     if (status === 200) {
  //       parsData(responseBody);
  //     } else if (status === 403) {
  //       toast.error(t('youDoNotHavePermission'));
  //     } else if (status === 404) {
  //       toast.warn(t('studentNotFound'));
  //     } else {
  //       toast.error(t('contactAdmin'));
  //     }
  //   }
  // };

  useEffect(() => {
    FetchDataUniversities();
    // handleGetStudentInfo();
  }, []);

  // eslint-disable-next-line space-before-function-paren, consistent-return
  async function handleWrongChoiceData(e) {
    setFormErrors([]);
    e.preventDefault();
    setLoadingBTN(true);
    setBlockSubmit(true);
    const national_number = e.target.national_number.value;
    const studentName = e.target.studentName.value;
    const certificateType = e.target.certificateType.value;
    const originGovernorate = e.target.originGovernorate.value;
    const residenceGovernorate = e.target.residenceGovernorate.value;
    const studentGPA = e.target.studentGPA.value;
    const acceptedUniversity = e.target.acceptedUniversity.value;
    const acceptedSpecialization = e.target.acceptedSpecialization.value;
    const gender = e.target.gender.value;
    const religion = e.target.religion.value;
    const secondaryBranch = e.target.secondaryBranch.value;
    const firstUniversity = e.target.firstUniversity.value;
    const firstMajor = e.target.firstMajor.value;
    const secondUniversity = e.target.secondUniversity.value;
    const secondMajor = e.target.secondMajor.value;
    const thirdUniversity = e.target.thirdUniversity.value;
    const thirdMajor = e.target.thirdMajor.value;
    const fourthUniversity = e.target.fourthUniversity.value;
    const fourthMajor = e.target.fourthMajor.value;
    const newMajor = e.target.newMajor.value;
    const newAcceptedMajor = e.target.newAcceptedMajor.value;

    const validatedFields = tranValidation.safeParse({
      newMajor: newMajor,
      newAcceptedMajor: newAcceptedMajor
    });
    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoadingBTN(false);
      setBlockSubmit(false);
    } else {
      setFormErrors([]);

      const response = await updateObjectedStudent(
        id,
        {
          national_number,
          studentName,
          certificateType,
          originGovernorate,
          residenceGovernorate,
          studentGPA,
          acceptedUniversity,
          acceptedSpecialization,
          gender,
          religion,
          secondaryBranch,
          firstUniversity,
          firstMajor,
          secondUniversity,
          secondMajor,
          thirdUniversity,
          thirdMajor,
          fourthUniversity,
          fourthMajor,
          newMajor,
          newAcceptedMajor
        },
        locale
      );

      if (response === null) {
        toast.error(t('somethingWentWring'));
        setBlockSubmit(false);
      } else {
        const { status, responseBody } = response;
        if (status === 401) {
          return signOut({ callbackUrl: '/login' });
        }
        if (status === 200) {
          toast.success(t('objectedHasBeenAddedSuccessfully'));
          setTimeout(() => {
            router.push('/objected-students');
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
                      disabled={true}
                      id="firstUniversity"
                      name="firstUniversity"
                      className={disabledFieldsClasses}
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
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="firstMajor"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      disabled={true}
                      id="firstMajor"
                      name="firstMajor"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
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
                      disabled={true}
                      id="secondUniversity"
                      name="secondUniversity"
                      className={disabledFieldsClasses}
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
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="secondMajor"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      disabled={true}
                      id="secondMajor"
                      name="secondMajor"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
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
                      disabled={true}
                      id="thirdUniversity"
                      name="thirdUniversity"
                      className={disabledFieldsClasses}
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
                  </div>

                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="thirdMajor"
                    >
                      <span className="text-transparent">*</span>
                    </label>
                    <select
                      disabled={true}
                      id="thirdMajor"
                      name="thirdMajor"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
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
                      disabled={true}
                      id="fourthUniversity"
                      name="fourthUniversity"
                      className={disabledFieldsClasses}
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
                      id="fourthMajor"
                      name="fourthMajor"
                      className={disabledFieldsClasses}
                    >
                      <option value="" disabled>
                        -- {t('selectMajor')} --
                      </option>
                    </select>
                  </div>

                  {/* Last Two DropDown */}
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="newMajor"
                    >
                      {t('newMajor')}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="newMajor"
                      name="newMajor"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        -- {t('selectUniversity')} --
                      </option>
                    </select>
                    <FormErrorField error={formErrors?.newMajor} />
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
                    </select>
                    <FormErrorField error={formErrors?.newAcceptedMajor} />
                  </div>
                </div>
              </form>

              <div className="w-full flex flex-row justify-between">
                <Link
                  href="/objected-students"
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
                  {loadingBTN ? (
                    <LoadingOverlay width={25} height={25} />
                  ) : (
                    t('edit')
                  )}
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
