import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import Link from 'next/link';

const DropDownSettings = ({ t }) => {
  const pageName = [
    {
      name: t('notifications'),
      href: '#'
    },
    {
      name: t('processingSettings'),
      href: '/settings/processing'
    },
    {
      name: t('similarMajors'),
      href: '#'
    },
    {
      name: t('priorities'),
      href: '/settings/all-priorities'
    }
  ];
  return (
    <Popover className="relative">
      <PopoverButton className="inline-flex items-center gap-x-1 hover:text-secondary-darkGold text-white focus-visible:outline-none">
        <span> {t('settings')}</span>
        <ChevronDownIcon aria-hidden="true" className="size-5" />
      </PopoverButton>

      <PopoverPanel
        transition
        className="absolute left-1/2 z-10 mt-5 flex w-80 -translate-x-1/2 px-4 transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in"
      >
        <div className="w-screen max-w-md flex-auto overflow-hidden rounded-3xl bg-secondary-lightGray text-sm/6 shadow-lg ring-1 ring-gray-900/5">
          <div>
            {pageName.map((item, index) => (
              <div
                key={item.name}
                className="group relative justify-center flex gap-x-6 w-full rounded-lg p-4 hover:bg-secondary-hoverGray"
              >
                <div>
                  <Link
                    href={item.href}
                    className="font-semibold  text-gray-900 hover:text-secondary-darkGold"
                  >
                    {item.name}
                    {/* The below index to remove the border from last element */}
                    {index !== pageName.length - 1 && (
                      <span className="absolute inset-0 text-center border-b border-b-[#00000030]" />
                    )}
                  </Link>
                  <p className="mt-1 text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PopoverPanel>
    </Popover>
  );
};
export default DropDownSettings;
