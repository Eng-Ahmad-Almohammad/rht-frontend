'use client';

import { checkSMS } from '@/lib/actions';
import { signOut } from 'next-auth/react';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const CheckField = ({
  isChecked,
  id,
  setSelectedStudents,
  selectedStudents
}) => {
  const [check, setCheck] = useState(isChecked);
  const { t } = useTranslation(['translation']);

  const handleCheck = async (id, isCheck) => {
    const response = await checkSMS(id, isCheck);
    if (response.status === 401) {
      signOut();
      return;
    } else if (response.status === 200) {
      if (!isCheck) {
        selectedStudents.push(id);
        setSelectedStudents(selectedStudents);
      } else {
        const indexToRemove = selectedStudents.indexOf(id);
        selectedStudents.splice(indexToRemove, 1);
        setSelectedStudents(selectedStudents);
      }
    } else {
      toast.error(t('contactAdmin'));
      window.location.reload();
    }
  };

  return (
    <div className="flex flex-col justify-end items-center gap-3">
      <input
        type="checkbox"
        className="mr-2 w-5"
        checked={check}
        onChange={() => {
          handleCheck(id, check);
          setCheck(pre => !pre);
        }}
        name={`student-${id}`}
      />
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default CheckField;
