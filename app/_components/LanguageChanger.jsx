'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useCurrentLocale } from 'next-i18n-router/client';
import i18nConfig from '@/i18nConfig';
import Image from 'next/image';

const LanguageChanger = () => {
  const currentLocale = useCurrentLocale(i18nConfig);
  const router = useRouter();
  const currentPathname = usePathname();

  const handleChange = newLocale => {
    if (newLocale === currentLocale) return;
    // set cookie for next-i18n-router
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${date.toUTCString()};path=/`;

    // redirect to the new locale path
    if (
      currentLocale === i18nConfig.defaultLocale &&
      !i18nConfig.prefixDefault
    ) {
      router.push('/' + newLocale + currentPathname);
    } else {
      router.push(
        currentPathname.replace(`/${currentLocale}`, `/${newLocale}`)
      );
    }
    router.refresh();
  };

  return (
    <div
      onClick={() => handleChange(currentLocale === 'ar' ? 'en' : 'ar')}
      className="cursor-pointer flex justify-between px-4 py-2 text-black hover:bg-gray-100 hover:text-secondary-darkGold"
    >
      <button>{currentLocale === 'ar' ? 'English' : 'العربية'}</button>
      <Image src="/Language.png" width={25} height={25} alt="logo" />
    </div>
  );
};

export default LanguageChanger;
