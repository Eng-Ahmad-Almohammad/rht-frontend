'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';

import { useTranslation } from 'react-i18next';
import {
  GetGovernorates,
  getUniversities,
  updatePriorities
} from '@/lib/actions';
import { toast } from 'react-toastify';
import Loading from '@/app/_components/Loading';
import { editPrioritiesSchema } from '@/lib/zod';
import FormErrorField from '@/app/_components/FormErrorField';
import { signOut } from 'next-auth/react';
import LoadingOverlay from '@/app/_components/loading-overlay';

const EditPrioritiesModal = ({
  editPriorities,
  setOpenEditModal,
  openEditModal,
  update,
  setUpdate
}) => {
  const { t, i18n } = useTranslation(['translation']);
  const [loading, setLoading] = useState(false);
  const [governorates, setGovernorates] = useState([]);
  const [formErrors, setFormErrors] = useState([]);
  const [loadingBTN, setLoadingBTN] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  const tranValidation = editPrioritiesSchema(t);
  const [unselectedUniversities, setUnselectedUniversities] = useState([]);
  const [selectedUniversities, setSelectedUniversities] = useState([]);
  const locale = i18n.language;

  const [priorityNumberValidation, setPriorityNumberValidation] = useState([]);

  async function FetchDataGovernorates() {
    setLoading(true);
    const response = await GetGovernorates();
    if (response === null) {
      toast.error(t('failedToFetchPermissionsData'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setGovernorates(responseBody);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  }

  async function FetchDataUniversities() {
    setLoading(true);
    const response = await getUniversities();
    if (response === null) {
      toast.error(t('failedToFetchPermissionsData'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        const selectedData = [];
        const unSelectedData = [];
        responseBody.map(university => {
          const un = editPriorities?.universities.find(
            item => item.id === university.id
          );
          if (un) {
            selectedData.push({
              ...university,
              checked: true,
              order: un.order
            });
          } else {
            unSelectedData.push(university);
          }
        });
        setUnselectedUniversities(unSelectedData);
        setSelectedUniversities(selectedData);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    FetchDataGovernorates();
    FetchDataUniversities();
  }, []);

  const handleCheck = id => {
    const foundIndex = unselectedUniversities.findIndex(obj => obj.id === id);
    const foundObject = unselectedUniversities.splice(foundIndex, 1)[0];
    const newSelected = [{ ...foundObject, order: 0 }, ...selectedUniversities];
    setSelectedUniversities(newSelected);
  };

  const handleUncheck = id => {
    const foundIndex = selectedUniversities.findIndex(obj => obj.id === id);
    const foundObject = selectedUniversities.splice(foundIndex, 1)[0];
    const newUnselected = [
      { ...foundObject, order: 0 },
      ...unselectedUniversities
    ];
    setUnselectedUniversities(newUnselected);
  };

  const handlePriorityChange = (index, order) => {
    const selected = [...selectedUniversities];
    selected[index].order = Number(order);
    setSelectedUniversities(selected);
  };

  useEffect(() => {
    if (formErrors?.priorityNumber) {
      // A Set ensures that all elements are unique
      const uniqueValues = [...new Set(formErrors.priorityNumber)];
      setPriorityNumberValidation(uniqueValues);
    }
  }, [formErrors]);

  async function handleEditPriorities(e) {
    e.preventDefault();
    setFormErrors([]);
    setPriorityNumberValidation([]);
    setLoadingBTN(true);
    setBlockSubmit(true);

    const governorate_id = editPriorities?.governorate_id;

    const priorityNumber = selectedUniversities.map(v => v.order);
    const validatedFields = tranValidation.safeParse({
      governorate_id: governorate_id,
      priorityNumber: priorityNumber
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoadingBTN(false);
      setBlockSubmit(false);
      return;
    }

    const priority = {
      governorate: governorate_id,
      orders: selectedUniversities.map(university => ({
        university: university.id,
        order: Number(university.order)
      }))
    };

    try {
      const response = await updatePriorities(
        editPriorities.governorate_id,
        priority
      );
      if (response === null) {
        toast.error(t('failedToFetchGovernorate'));
      } else {
        const { status, responseBody } = response;
        if (status === 200) {
          toast.success(t('prioritiesHasBeenEditSuccessfully'));
          setOpenEditModal(false);
          setUpdate(!update);
        } else if (status === 400) {
          setFormErrors(responseBody);
          setBlockSubmit(false);
        } else if (status === 403) {
          toast.error(t('youDoNotHavePermission'));
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    } catch (error) {
      toast.error(t('unexpectedError'));
    } finally {
      setLoadingBTN(false);
    }
  }
  const handleClose = () => {
    setOpenEditModal(false);
  };

  return (
    // eslint-disable-next-line no-empty-function
    <Dialog
      open={openEditModal}
      onClose={() => handleClose()}
      className="relative z-10"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 sm:items-center sm:p-0">
          <DialogPanel className="relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
            <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
              <DialogTitle
                as="h3"
                className="text-base font-semibold text-gray-900"
              >
                {t('editPriority')}
              </DialogTitle>
              {loading ? (
                <div className="h-36 w-36">
                  <Loading />
                </div>
              ) : (
                <form
                  id="EditPriorityForm"
                  onSubmit={e => handleEditPriorities(e)}
                  className="mt-2"
                >
                  <div className="mb-4">
                    <label
                      htmlFor="governorate_id"
                      className="block text-primary-darkGreen font-bold mb-2"
                    >
                      {t('governorate')}
                      <span className="text-red-500"> * </span>
                    </label>
                    <select
                      disabled
                      name="governorate_id"
                      defaultValue={editPriorities?.governorate_id}
                      id="governorate_id"
                      className="block w-full mb-3 h-[45px] px-3 py-2 rounded-md shadow-sm cursor-not-allowed bg-gray-100 text-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
                    >
                      <option value="" disabled>
                        -- {t('selectGovernorate')} --
                      </option>

                      {governorates.map(option => (
                        <option key={option.id} value={option.id}>
                          {locale === 'en' ? option.name_en : option.name_ar}
                        </option>
                      ))}
                    </select>
                    <FormErrorField error={formErrors?.governorate_id} />
                  </div>
                </form>
              )}
              {loading === true ? (
                ''
              ) : (
                <ul className="space-y-2 h-96 overflow-auto ">
                  {selectedUniversities.map((un, i) => {
                    return (
                      <>
                        <li
                          key={un.id}
                          className="flex items-center justify-between w-full"
                        >
                          <input
                            type="checkbox"
                            className="mr-2 w-5"
                            checked={true}
                            onChange={() => handleUncheck(un.id)}
                            name={`checkUniversity-${un.id}`}
                          />
                          <label className=" w-[80%]">
                            {locale === 'ar' ? un.name_ar : un.name_en}
                          </label>
                          <input
                            className="mb-3 appearance-none block w-[30%] text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                            type="number"
                            min="1"
                            id={`priorityNumber-${un.id}`}
                            name="priorityNumber"
                            placeholder={
                              locale === 'ar' ? 'رقم الأولوية' : 'Priority'
                            }
                            defaultValue={un.order || ''}
                            onInput={e => {
                              // Ensure only integers are entered
                              e.target.value = e.target.value.replace(
                                /\D/g,
                                ''
                              );
                            }}
                            onChange={e =>
                              handlePriorityChange(i, e.target.value)
                            }
                          />
                        </li>
                      </>
                    );
                  })}
                  {unselectedUniversities.map(university => (
                    <li
                      key={university.id}
                      className="flex items-center justify-between w-full"
                    >
                      <label className=" w-[80%]">
                        <input
                          type="checkbox"
                          className="mr-2 w-5"
                          checked={false}
                          onChange={() => handleCheck(university.id)}
                          name="checkUniversity"
                        />
                        {locale === 'ar'
                          ? university.name_ar
                          : university.name_en}
                      </label>
                      <input
                        className="mb-3 appearance-none block w-[30%] 
                           rounded py-3 px-4 leading-tight  focus:bg-white focus:border-gray-500
                         cursor-not-allowed bg-gray-100 text-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400
                         "
                        type="number"
                        min="1"
                        id="priorityNumber"
                        name="priorityNumber"
                        value={''}
                        placeholder={
                          locale === 'ar' ? 'رقم الأولوية' : 'Priority'
                        }
                        onChange={e =>
                          handlePriorityChange(university.id, e.target.value)
                        }
                        disabled={true}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-col sm:px-6 justify-between">
              <div className="text-xl mb-3">
                <FormErrorField error={priorityNumberValidation} />
              </div>
              <div className="flex flex-row justify-between w-full">
                <button
                  type="button"
                  onClick={() => setOpenEditModal(false)}
                  disabled={loadingBTN || blockSubmit}
                  className="bg-primary-red p-3 text-white text-center rounded-md min-w-24 hover:bg-red-500  "
                >
                  {t('cancel')}
                </button>
                <button
                  form="EditPriorityForm"
                  disabled={loadingBTN || blockSubmit}
                  type="submit"
                  className="min-w-[100px] flex justify-center items-center text-center bg-primary-darkGreen w-full sm:w-auto text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
                >
                  {loadingBTN ? <LoadingOverlay /> : t('save')}
                </button>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default EditPrioritiesModal;
