'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';

import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { signOut } from 'next-auth/react';
import { deleteSMSNotification } from '@/lib/actions';
import LoadingOverlay from '@/app/_components/loading-overlay';

const ConfirmDeleteModal = ({
  deleteNotificationId,
  setRefreshDelete,
  refreshDelete,
  confirmDeleteModal,
  setConfirmDeleteModal
}) => {
  const { t } = useTranslation(['translation']);
  const [loadingBTN, setLoadingBTN] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    setLoadingBTN(true);
    setBlockSubmit(true);
    const response = await deleteSMSNotification(deleteNotificationId);
    if (response === null) {
      toast.error('failedToDeleteNotificationTemplate');
      setConfirmDeleteModal(false);
    } else {
      const { status } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 204) {
        setLoading(true);
        toast.success(t('notificationTemplateHasBeenDeletedSuccessfully'));
        setConfirmDeleteModal(false);
        setRefreshDelete(!refreshDelete);
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setConfirmDeleteModal(false);
      } else {
        toast.error(t('contactAdmin'));
        setConfirmDeleteModal(false);
      }
    }
    return setLoadingBTN(false), setBlockSubmit(false);
  };
  const handleClose = () => {
    setConfirmDeleteModal(false);
  };
  return (
    <>
      <Dialog
        open={confirmDeleteModal}
        onClose={() => {
          handleClose();
        }}
        className="relative z-10"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-500/75 transition-opacity"
        />
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          {loading ? (
            <LoadingOverlay />
          ) : (
            <div className="flex min-h-full items-end justify-center p-4 sm:items-center sm:p-0">
              <DialogPanel className="relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                  <DialogTitle
                    as="h3"
                    className="text-xl font-semibold text-gray-900"
                  >
                    {t('deleteNotificationTemplate')}
                  </DialogTitle>
                  <DialogTitle
                    as="h3"
                    className="mt-7 text-xl text-primary-darkGreen"
                  >
                    {t('confirmationDeleteNotificationTemplate')}
                  </DialogTitle>
                </div>

                <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 justify-between">
                  <button
                    onClick={() => handleDelete()}
                    type="submit"
                    disabled={loadingBTN || blockSubmit}
                    className="min-w-[100px] flex justify-center items-center text-center bg-primary-darkGreen w-full sm:w-auto text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
                  >
                    {t('save')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteModal(false)}
                    className="bg-primary-red p-3 text-white text-center rounded-md min-w-24 hover:bg-red-500  "
                  >
                    {t('cancel')}
                  </button>
                </div>
              </DialogPanel>
            </div>
          )}
        </div>
      </Dialog>
    </>
  );
};

export default ConfirmDeleteModal;
