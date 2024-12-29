'use client';
import React from 'react';
import { useTranslation } from 'react-i18next';

const WarningBannar = ({ notes }) => {
  const { t } = useTranslation(['translation']);
  return (
    <div className="bg-[#f5f3dd]  border-l-4 border-[1px] border-yellow-500 text-yellow-700 p-4 my-4 mx-auto rounded-md w-[90%]">
      <h2 className="font-bold text-xl mb-2">{t('note')}</h2>

      <ul className="list-disc pl-6">
        {notes.map((note, index) => (
          <li key={index} className="text-sm">
            {note.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WarningBannar;
