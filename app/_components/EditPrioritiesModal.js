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
  addNewPriorities,
  GetGovernorates,
  GetUniversities
} from '@/lib/actions';
import { toast } from 'react-toastify';
import Loading from './Loading';
import { createPrioritiesSchema } from '@/lib/zod';
import FormErrorField from './FormErrorField';
import { signOut } from 'next-auth/react';

const EditPrioritiesModal = editPriorities => {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation(['translation']);
  const { i18n } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [governorates, setGovernorates] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [formErrors, setFormErrors] = useState([]);
  const [loadingBTN, setLoadingBTN] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  const tranValidation = createPrioritiesSchema(t);
  const validations = 'validations:';
  const locale = i18n.language;

  async function FetchDataGovernorates() {
    setLoading(true);

    const response = await GetGovernorates();
    if (response === null) {
      toast.error(t(`${validations}failedToFetchPermissionsData`));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setGovernorates(responseBody);
      } else if (status === 403) {
        toast.error(t(`${validations}youDoNotHavePermission`));
      } else {
        toast.error(t(`${validations}contactAdmin`));
      }
    }
    setLoading(false);
  }

  async function FetchDataUniversities() {
    setLoading(true);
    const response = await GetUniversities();
    if (response === null) {
      toast.error(t(`${validations}failedToFetchPermissionsData`));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setUniversities(responseBody);
      } else if (status === 403) {
        toast.error(t(`${validations}youDoNotHavePermission`));
      } else {
        toast.error(t(`${validations}contactAdmin`));
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    FetchDataGovernorates();
    FetchDataUniversities();
  }, []);

  const handleCheck = id => {
    setUniversities(prevUniversities =>
      prevUniversities.map(university =>
        university.id === id
          ? { ...university, checked: !university.checked, priority: null }
          : university
      )
    );
  };
  const handlePriorityChange = (id, priority) => {
    setUniversities(prevUniversities =>
      prevUniversities.map(university =>
        university.id === id
          ? { ...university, priority: Number(priority) || null }
          : university
      )
    );
  };

  const sortedUniversities = [...universities]?.sort((a, b) => {
    // Checked universities appear at the top
    if (a.checked && !b.checked) return -1;
    if (!a.checked && b.checked) return 1;

    // If both are checked or unchecked, sort by priority (ascending)
    if (a.priority !== null && b.priority !== null)
      return a.priority - b.priority;

    // If only one has a priority, it comes first
    if (a.priority !== null) return -1;
    if (b.priority !== null) return 1;

    // Otherwise, maintain the order by ID
    return a.id - b.id;
  });

  async function CreatePriorities(e) {
    e.preventDefault();
    setFormErrors([]);
    setLoadingBTN(true);
    setBlockSubmit(true);

    const governorate_id = e.target.governorate_id.value;
    const validatedFields = tranValidation.safeParse({
      governorate_id: governorate_id
      // universities: universities
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoadingBTN(false);
      setBlockSubmit(false);
      return;
    }

    const priority = [
      {
        governorate_id: governorate_id,
        orders: universities
          .filter(university => university.checked)
          .map((university, index) => ({
            university: university.id,
            order: Number(university.priority || index + 1)
          }))
      }
    ];

    try {
      const response = await addNewPriorities(priority);
      if (response === null) {
        toast.error(t(`${validations}failedToFetchGovernorate`));
      } else {
        const { status, responseBody } = response;
        if (status === 201) {
          toast.success(t(`${validations}prioritiesHasBeenAddedSuccessfully`));
          setOpen(false);
        } else if (status === 400) {
          setFormErrors(responseBody);
          setBlockSubmit(false);
        } else if (status === 403) {
          toast.error(t(`${validations}youDoNotHavePermission`));
        } else {
          toast.error(t(`${validations}contactAdmin`));
        }
      }
    } catch (error) {
      toast.error(t(`${validations}unexpectedError`));
    } finally {
      setLoadingBTN(false);
    }
  }
  return (
    // eslint-disable-next-line no-empty-function
    <Dialog open={open} onClose={() => {}} className="relative z-10">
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
                {t('add_priorities')}
              </DialogTitle>

              {loading ? (
                <div className="h-36 w-36">
                  <Loading />
                </div>
              ) : (
                <form
                  id="AddPrioritiesForm"
                  onSubmit={e => CreatePriorities(e)}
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
                      name="governorate_id"
                      defaultValue={
                        editPriorities?.editPriorities?.governorate_id
                      }
                      id="governorate_id"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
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
                  {sortedUniversities.map(university => (
                    <li
                      key={university.id}
                      className="flex items-center justify-between w-full"
                    >
                      <label className=" w-[80%]">
                        <input
                          type="checkbox"
                          className="mr-2 w-5"
                          checked={
                            editPriorities?.editPriorities?.universities?.some(
                              selectedUniversity =>
                                selectedUniversity.id === university.id
                            ) || false
                          }
                          onChange={() => handleCheck(university.id)}
                          name="checkUniversity"
                        />
                        {locale === 'ar'
                          ? university.name_ar
                          : university.name_en}
                      </label>
                      <input
                        className={`mb-3 appearance-none block w-[30%] ${
                          !university.checked
                            ? editPriorities?.editPriorities?.universities?.find(
                                selectedUniversity =>
                                  selectedUniversity.id === university.id
                              )?.order
                            : university.checked
                              ? 'bg-white'
                              : 'bg-secondary-gray'
                        } text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500`}
                        type="number"
                        min="1"
                        id="priority"
                        name="priority"
                        value={
                          university.checked
                            ? editPriorities?.editPriorities?.universities?.find(
                                selectedUniversity =>
                                  selectedUniversity.id === university.id
                              )?.order
                            : editPriorities?.editPriorities?.universities?.find(
                                selectedUniversity =>
                                  selectedUniversity.id === university.id
                              )?.order
                        }
                        placeholder={
                          locale === 'ar' ? 'رقم الأولوية' : 'Priority'
                        }
                        onChange={e =>
                          handlePriorityChange(university.id, e.target.value)
                        }
                        disabled={
                          university.checked
                            ? editPriorities?.editPriorities?.universities?.find(
                                selectedUniversity =>
                                  selectedUniversity.id === university.id
                              )?.order
                            : university.checked
                        }
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 justify-between">
              <button
                form="AddPrioritiesForm"
                type="submit"
                disabled={loadingBTN || blockSubmit}
                // onClick={() => setOpen(false)}
                className="min-w-[100px] flex justify-center items-center text-center bg-primary-darkGreen w-full sm:w-auto text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
              >
                {t('save')}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="bg-primary-red p-3 text-white text-center rounded-md min-w-24 hover:bg-red-500  "
              >
                {t('cancel')}
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default EditPrioritiesModal;
