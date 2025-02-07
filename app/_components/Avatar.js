'use client';

import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import Link from 'next/link';
import LanguageChanger from '@/app/_components/LanguageChanger';
import Image from 'next/image';
import { signOut, getSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { GetCurrentUserData } from '@/lib/actions';
import { useTranslation } from 'react-i18next';
import { blacklistRefreshToken } from '@/lib/auth';

const Avatar = ({ t }) => {
  // eslint-disable-next-line no-unused-vars
  const [session, setSession] = useState({});
  const [response, setResponse] = useState({});

  const { i18n } = useTranslation();
  const locale = i18n.language;

  useEffect(() => {
    // eslint-disable-next-line consistent-return
    const fetchData = async () => {
      try {
        const data = await getSession();
        setSession(data);

        if (data?.user?.id) {
          const userData = await GetCurrentUserData(data.user.id);
          setResponse(userData);
        }
      } catch (error) {
        return error;
      }
    };
    fetchData();
  }, []);

  const logout = async () => {
    const refresh = session.user.refresh;

    await blacklistRefreshToken({ refresh });
  };
  return (
    <Menu
      as="div"
      className={`relative inline-block text-left ${locale === 'en' ? 'ml-auto' : 'mr-auto'}`}
    >
      <MenuButton className="inline-flex  min-h-10 justify-center w-11 h-11 rounded-full  p-3 text-sm font-semibold text-black hover:bg-secondary-gray/20">
        <Image src={'/user.webp'} fill alt="user" />
      </MenuButton>
      <MenuItems
        transition
        className={`absolute ${locale === 'en' ? 'right-0' : 'left-0'}  z-10 mt-2 w-52 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in`}
      >
        <MenuItem>
          <LanguageChanger />
        </MenuItem>
        <MenuItem>
          <Link
            href={`/profile/${session?.user?.id}`}
            className="flex justify-between px-4 py-2 text-sm text-black data-[focus]:bg-gray-100  data-[focus]:text-secondary-darkGold  "
          >
            {t('myProfile')}
            <span className="inline-flex p-1 w-7  justify-center  rounded-full bg-secondary-gray  text-sm font-semibold text-black ">
              {locale === 'ar'
                ? response?.responseBody?.full_name_ar?.charAt(0)
                : response?.responseBody?.full_name_en?.charAt(0)}
            </span>
          </Link>
        </MenuItem>

        <MenuItem
          onClick={() => {
            logout();
            signOut({ callbackUrl: '/login' });
          }}
        >
          <Link
            href="#"
            className="flex justify-between px-4 py-2 text-sm text-black data-[focus]:bg-gray-100  data-[focus]:text-secondary-darkGold  "
          >
            {t('signOut')}
            <Image src="/sign-out.png" width={25} height={25} alt="logo" />
          </Link>
        </MenuItem>
      </MenuItems>
    </Menu>
  );
};

export default Avatar;
