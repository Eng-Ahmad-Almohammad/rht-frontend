'use client';

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const useNavigationWarning = (shouldWarn = true) => {
  const { i18n } = useTranslation(['translation']);

  const locale = i18n.language;

  useEffect(() => {
    const handleBeforeUnload = e => {
      if (shouldWarn) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    const handlePopState = e => {
      if (
        shouldWarn &&
        !window.confirm(
          locale === 'ar'
            ? 'هل أنت متأكد أنك تريد مغادرة الصفحة؟ قد تفقد تغييراتك.'
            : 'Are you sure you want to leave? Changes you made may not be saved.'
        )
      ) {
        window.history.pushState(null, '', window.location.pathname);
        e.preventDefault();
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    window.addEventListener('popstate', handlePopState);

    window.history.pushState(null, '', window.location.pathname);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [shouldWarn]);
};

export default useNavigationWarning;
