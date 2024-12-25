import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import Button from '@/app/_components/button';

const ProcessSettingMajor = ({ setOpenModal, openModal, data }) => {
  const { t } = useTranslation(['translation']);

  const handleClose = () => {
    setOpenModal(false);
  };

  return (
    <Dialog open={openModal} onClose={handleClose} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity"
      />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 sm:items-center sm:p-0">
          <DialogPanel className="min-w-[700px] relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
            <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4 border-b-2 bg-gray-50">
              <DialogTitle
                as="h3"
                className="text-base font-semibold text-gray-900 "
              >
                {t('majorDetails')}
              </DialogTitle>
            </div>
            <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4 grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="mb-1">{t('majorNameArabic')}</label>
                <input
                  className="border-2 border-gray-300 py-1 px-2 rounded-md"
                  value={data.name_ar || ''}
                  disabled
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1">{t('majorNameEnglish')}</label>
                <input
                  className="border-2 border-gray-300 py-1 px-2 rounded-md"
                  value={data.name_en || ''}
                  disabled
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1">
                  {t('minimumAcceptanceRateReport')}
                </label>
                <input
                  className="border-2 border-gray-300 py-1 px-2 rounded-md"
                  value={data.approval_rate || ''}
                  disabled
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1">{t('gender')}</label>
                <input
                  className="border-2 border-gray-300 py-1 px-2 rounded-md"
                  value={data.genders || ''}
                  disabled
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1">{t('religion')}</label>
                <input
                  className="border-2 border-gray-300 py-1 px-2 rounded-md"
                  value={data.religions || ''}
                  disabled
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1">{t('secondaryBranch')}</label>
                <input
                  className="border-2 border-gray-300 py-1 px-2 rounded-md"
                  value={data.high_school_certificates || ''}
                  disabled
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1">{t('acceptedUniversity')}</label>
                <input
                  className="border-2 border-gray-300 py-1 px-2 rounded-md"
                  value={data.university_name || ''}
                  disabled
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1">{t('certificateType')}</label>
                <input
                  className="border-2 border-gray-300 py-1 px-2 rounded-md"
                  value={data.certificate_name || ''}
                  disabled
                />
              </div>
            </div>
            <div className="bg-gray-50 px-3 py-1 sm:flex sm:flex-col sm:px-6 justify-between border !border-t-2">
              <div className="flex flex-row justify-between w-full">
                <Button
                  btnType="button"
                  variation="dangerous"
                  type="button"
                  onClick={handleClose}
                >
                  {t('cancel')}
                </Button>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default ProcessSettingMajor;
