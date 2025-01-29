'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle
} from '@headlessui/react';

import { useTranslation } from 'react-i18next';
import FormErrorField from '@/app/_components/FormErrorField';
import { NoteSchema } from '@/lib/zod';
import { toast } from 'react-toastify';
import { addNote, toggleHeighEducationApprove } from '@/lib/actions';
import { signOut } from 'next-auth/react';

const ApprovalNote = ({
  show,
  setShow,
  setRefresh,
  setLoading,
  setHeighEductionApproval
}) => {
  const { t } = useTranslation(['translation']);
  const [text, setText] = useState('');
  const [formErrors, setFormErrors] = useState([]);
  const tranValidation = NoteSchema(t);
  const handleClose = () => {
    setShow(false);
  };
  const handleSubmit = async () => {
    const validatedFields = tranValidation.safeParse({
      text: text
    });

    if (!validatedFields.success) {
      setFormErrors(validatedFields.error.flatten().fieldErrors);
      setLoading(false);
    } else {
      const response = await addNote(JSON.stringify({ text: text }));
      if (response === null) {
        toast.error(t('somethingWentWring'));
      } else {
        const { status } = response;
        if (status === 201) {
          const response = await toggleHeighEducationApprove();
          if (response === null) {
            toast.error(t('somethingWentWring'));
            setLoading(false);
          } else {
            const { status } = response;
            if (status === 401) {
              signOut();
              return;
            }
            if (status === 403) {
              toast.error(t('youDoNotHavePermission'));
              setLoading(false);
            } else if (status === 200) {
              setHeighEductionApproval(true);
              toast.success(t('acceptHeighEduction'));
              setLoading(false);
              setRefresh(true);
              window.location.reload();
              handleClose();
            } else {
              toast.error(t('contactAdmin'));
              setLoading(false);
            }
          }
        } else {
          toast.error(t('contactAdmin'));
        }
      }
      setLoading(false);
    }
  };

  return (
    <>
      <Dialog
        open={show}
        onClose={() => {
          // Prevent the dialog from closing on outside clicks
          if (show) return;
          handleClose();
        }}
        className="relative z-20"
      >
        <DialogBackdrop className="fixed inset-0 bg-gray-800/50 backdrop-blur-sm" />
        <div className="fixed inset-0 z-20 flex items-center justify-center px-4 sm:px-0">
          <DialogPanel className="w-full max-w-lg rounded-lg bg-white shadow-lg transition-all sm:p-6">
            <div className="px-6 pt-4">
              <DialogTitle
                as="h3"
                className="text-2xl font-semibold text-gray-900"
              >
                {t('addNote')}
              </DialogTitle>
            </div>
            <div className="mt-4 px-6">
              <textarea
                onChange={e => setText(e.target.value)}
                name="note"
                id="note"
                rows="8"
                placeholder={`${t('addNote')}...`}
                className="w-full rounded-md border border-gray-300 p-3 text-sm text-gray-900 shadow-sm focus:border-primary-darkGreen focus:ring-primary-darkGreen"
              />
              <FormErrorField error={formErrors?.text} />
            </div>
            <div className="flex items-center justify-end gap-4 bg-gray-50 px-6 py-4 mt-4 rounded-b-lg">
              <button
                onClick={() => {
                  setLoading(true);
                  handleSubmit();
                }}
                className="min-w-[100px] flex justify-center items-center rounded-md bg-primary-darkGreen px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-hoverDarkGreen focus:outline-none focus:ring focus:ring-primary-darkGreen focus:ring-offset-2"
              >
                {t('save')}
              </button>
              <button
                onClick={handleClose}
                className="min-w-[100px] flex justify-center items-center rounded-md bg-primary-red px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-400 focus:outline-none focus:ring focus:ring-primary-darkGreen focus:ring-offset-2"
              >
                {t('cancel')}
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

export default ApprovalNote;
