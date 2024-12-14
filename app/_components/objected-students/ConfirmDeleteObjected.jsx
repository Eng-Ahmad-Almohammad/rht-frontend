import {
  Dialog,
  DialogBackdrop,
  DialogTitle,
  DialogPanel
} from '@headlessui/react';
import { signOut } from 'next-auth/react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { toast } from 'react-toastify';
import { deleteManuallyAddedObjectedStudent } from '@/lib/actions';

const ConfirmDeleteObjectedModal = ({
  isOpen,
  onClose,
  objectedId,
  setIsDeleted
}) => {
  const { t } = useTranslation(['translation']);
  const handleClose = () => {
    onClose();
  };
  // eslint-disable-next-line consistent-return
  const handleDelete = async () => {
    const response = await deleteManuallyAddedObjectedStudent(objectedId);
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 204) {
        toast.success(t('studentIsDeleted'));
        handleClose();
        setIsDeleted();
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }

    // Clean up in case component unmounts
    return () => document.body.classList.remove('overflow-hidden');
  }, [isOpen]);

  return (
    <Dialog
      open={isOpen}
      onClose={() => {
        // Prevent the dialog from closing on outside clicks
        if (isOpen) return;
        handleClose();
      }}
      className="relative z-50"
    >
      {/* Backdrop */}
      <DialogBackdrop className="fixed inset-0 bg-black/30 transition-opacity" />

      {/* Panel */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-lg md:max-w-xl lg:max-w-2xl bg-white rounded-lg shadow-lg">
          {/* Header */}
          <div className="p-4 flex justify-between items-center border-b border-gray-200">
            <DialogTitle className="text-xl font-semibold">
              {t('deleteObjectedStudent')}
            </DialogTitle>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
              aria-label="Close dialog"
            >
              X
            </button>
          </div>

          {/* Content */}
          <div className="p-4">
            <p className="text-gray-600">{t('deleteObjectedStudentMessage')}</p>

            {/* Footer */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleClose}
                className="w-full py-2.5 rounded-md font-medium text-gray-600 border border-gray-300 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleDelete}
                className="w-full py-2.5 rounded-md font-medium text-red-500 border border-red-500 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                {t('confirm')}
              </button>
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default ConfirmDeleteObjectedModal;
