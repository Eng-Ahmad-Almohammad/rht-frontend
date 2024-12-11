'use client';

import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { signOut, getSession } from 'next-auth/react';

import Link from 'next/link';
import LanguageChanger from '@/app/_components/LanguageChanger';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const Avatar = ({ t, locale }) => {
  const [session, setSession] = useState();
  const setUserSession = async () => {
    setSession(await getSession());
  };

  useEffect(() => {
    setUserSession();
  }, []);
  return (
    <Menu
      as="div"
      className={`relative inline-block text-left ${locale === 'en' ? 'ml-auto' : 'mr-auto'}`}
    >
      <MenuButton className="inline-flex  justify-center w-11 rounded-full bg-secondary-gray p-3 text-sm font-semibold text-white ">
        S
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
            <span className="inline-flex p-1 w-7  justify-center  rounded-full bg-secondary-gray  text-sm font-semibold text-white ">
              S
            </span>
          </Link>
        </MenuItem>

        <MenuItem onClick={() => signOut()}>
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
