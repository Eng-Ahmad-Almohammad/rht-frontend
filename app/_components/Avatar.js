'use client';

import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import Image from 'next/image';
import Link from 'next/link';

const Avatar = () => {
  return (
    <Menu as="div" className="relative inline-block text-left ml-auto">
      <MenuButton className="inline-flex  justify-center w-11 rounded-full bg-secondary-gray p-3 text-sm font-semibold text-white ">
        S
      </MenuButton>

      <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-52 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
      >
        <MenuItem>
          <Link
            href="#"
            className="flex justify-between px-4 py-2 text-sm text-black data-[focus]:bg-gray-100  data-[focus]:text-secondary-darkGold  "
          >
            Language
            <Image src="/Language.png" width={25} height={25} alt="logo" />
          </Link>
        </MenuItem>
        <MenuItem>
          <Link
            href="#"
            className="flex justify-between px-4 py-2 text-sm text-black data-[focus]:bg-gray-100  data-[focus]:text-secondary-darkGold  "
          >
            My Profile
            <span className="inline-flex p-1 w-7  justify-center  rounded-full bg-secondary-gray  text-sm font-semibold text-white ">
              S
            </span>
          </Link>
        </MenuItem>
        <MenuItem>
          <Link
            href="#"
            className="flex justify-between px-4 py-2 text-sm text-black data-[focus]:bg-gray-100  data-[focus]:text-secondary-darkGold  "
          >
            Sign Out
            <Image src="/sign-out.png" width={25} height={25} alt="logo" />
          </Link>
        </MenuItem>
      </MenuItems>
    </Menu>
  );
};

export default Avatar;
