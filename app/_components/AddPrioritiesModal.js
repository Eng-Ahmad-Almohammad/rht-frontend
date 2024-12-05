'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';

import { useTranslation } from 'react-i18next';

const AddPrioritiesModal = () => {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation(['translation']);
  const { i18n } = useTranslation();
  const locale = i18n.language;

  const governors = [
    {
      id: 0,
      name_en: 'Irbid',
      name_ar: 'إربد'
    },
    {
      id: 1,
      name_en: 'Amman',
      name_ar: 'عمان'
    },
    {
      id: 2,
      name_en: 'Mafraq',
      name_ar: 'المفرق'
    },
    {
      id: 3,
      name_en: 'Ajloun',
      name_ar: 'عجلون'
    },
    {
      id: 4,
      name_en: 'Jerash',
      name_ar: 'جرش'
    }
  ];
  const [universities, setUniversities] = useState([
    {
      id: 1,
      name_en: 'University of Jordan',
      name_ar: 'الجامعة الأردنية',
      checked: false,
      priority: null
    },
    {
      id: 2,
      name_en: 'Jordan University of Science and Technology',
      name_ar: 'جامعة العلوم والتكنولوجيا الأردنية',
      checked: false,
      priority: null
    },
    {
      id: 3,
      name_en: 'Yarmouk University',
      name_ar: 'جامعة اليرموك',
      checked: false,
      priority: null
    },
    {
      id: 4,
      name_en: 'Mutah University',
      name_ar: 'جامعة مؤتة',
      checked: false,
      priority: null
    },
    {
      id: 5,
      name_en: 'Al-Balqa Applied University',
      name_ar: 'جامعة البلقاء التطبيقية',
      checked: false,
      priority: null
    }
  ]);
  const handleCheck = id => {
    setUniversities(prevTools =>
      prevTools.map(universities =>
        universities.id === id
          ? { ...universities, checked: !universities.checked, priority: null }
          : universities
      )
    );
  };

  const handlePriorityChange = (id, priority) => {
    setUniversities(prevTools =>
      prevTools.map(universities =>
        universities.id === id
          ? { ...universities, priority: Number(priority) || null }
          : universities
      )
    );
  };

  // Sort tools by priority if set, else keep the order
  const sortedTools = [...universities].sort((a, b) => {
    if (a.priority !== null && b.priority !== null)
      return a.priority - b.priority;
    if (a.priority !== null) return -1;
    if (b.priority !== null) return 1;
    return a.id - b.id;
  });

  return (
    // eslint-disable-next-line no-empty-function
    <Dialog open={open} onClose={() => {}} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4   sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-lg bg-white   shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
          >
            <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
              <div className="mt-3   sm:ml-4 sm:mt-0">
                <DialogTitle
                  as="h3"
                  className="text-base font-semibold text-gray-900"
                >
                  {t('add_priorities')}
                </DialogTitle>
                <div className="mt-2">
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="governorate"
                    >
                      {t('governorate')}
                      <span className="text-red-500"> * </span>
                    </label>
                    <select
                      id="governorate"
                      name="governorate"
                      className="block w-full mb-3 h-[45px] px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm"
                      defaultValue={'governorate'}
                    >
                      <option value="" disabled>
                        -- {t('selectGovernorate')} --
                      </option>
                      {governors.map(option => (
                        <option key={option.id} value={option.id}>
                          {locale === 'en' ? option.name_en : option.name_ar}
                        </option>
                      ))}
                    </select>
                    {/* <FormErrorField error={formErrors?.military_rank} /> */}
                  </div>
                </div>
                <div className="mt-2">
                  <div className="col-span-1 px-3 mb-4">
                    <label
                      className="block   tracking-wide text-primary-darkGreen font-bold mb-2"
                      htmlFor="choose_university"
                    >
                      {t('choose_university')}
                      <span className="text-red-500"> * </span>
                    </label>
                    <div className="flex flex-col gap-2">
                      <ul>
                        {sortedTools.map(universities => (
                          <li
                            key={universities.id}
                            className="flex flex-row w-full justify-between"
                          >
                            <label>
                              <input
                                className={`${locale === 'ar' ? 'ml-3' : 'mr-3'}`}
                                type="checkbox"
                                checked={universities.checked}
                                onChange={() => handleCheck(universities.id)}
                              />
                              {locale === 'ar'
                                ? universities.name_ar
                                : universities.name_en}
                            </label>
                            <input
                              className={`mb-3 appearance-none block w-[30%] ${universities.checked ? 'bg-white' : 'bg-secondary-gray'}  text-primary-darkGreen border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500`}
                              type="number"
                              min="1"
                              placeholder={
                                locale === 'ar' ? 'رقم الأولوية' : 'Priority'
                              }
                              value={universities.priority || ''}
                              onChange={e =>
                                handlePriorityChange(
                                  universities.id,
                                  e.target.value
                                )
                              }
                              disabled={universities.checked ? false : true}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* <FormErrorField error={formErrors?.military_rank} /> */}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 justify-between">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="min-w-[100px] flex justify-center items-center text-center bg-primary-darkGreen w-full sm:w-auto text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
              >
                {t('save')}
              </button>
              <button
                type="button"
                data-autofocus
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
export default AddPrioritiesModal;
