'use client';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

const DropDownSettings = ({ user }) => {
  const { t } = useTranslation('translation');

  const pageName = [
    {
      name: t('notifications'),
      href: '/settings/notifications',
      allowed: user.permissions.includes('11') || user.isAdmin
    },
    {
      name: t('processingSettings'),
      href: '/settings/processing',
      allowed: user.permissions.includes('3') || user.isAdmin
    },
    {
      name: t('similarMajors'),
      href: '/settings/similar-majors',
      allowed: user.permissions.includes('4') || user.isAdmin
    },
    {
      name: t('priorities'),
      href: '/settings/all-priorities',
      allowed: user.permissions.includes('5') || user.isAdmin
    }
  ];

  return (
    <Popover className="relative">
      <PopoverButton className="inline-flex items-center gap-x-1 hover:text-secondary-darkGold text-white focus-visible:outline-none">
        <span>{t('settings')}</span>
        <ChevronDownIcon aria-hidden="true" className="size-5" />
      </PopoverButton>
      <PopoverPanel className="absolute left-1/2 z-20 mt-5 flex w-60 -translate-x-1/2 px-4 transition-transform duration-200 ease-out">
        <div className="text-black w-screen max-w-md flex-auto overflow-hidden rounded-3xl bg-secondary-lightGray text-sm/6 shadow-lg ring-1 ring-gray-900/5">
          {pageName
            .filter(item => item.allowed)
            .map((item, index) => (
              <Popover.Button key={item.name} as={Link} href={item.href}>
                <div className="group relative flex justify-center gap-x-6 w-full rounded-lg p-4 hover:bg-secondary-hoverGray hover:text-secondary-darkGold">
                  <span className="font-semibold">{item.name}</span>
                  {index !== pageName.filter(i => i.allowed).length - 1 && (
                    <span className="absolute inset-0 text-center border-b border-b-[#00000030]" />
                  )}
                </div>
              </Popover.Button>
            ))}
        </div>
      </PopoverPanel>
    </Popover>
  );
};

export default DropDownSettings;
