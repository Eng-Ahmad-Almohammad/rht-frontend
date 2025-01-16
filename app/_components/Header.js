'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Avatar from './Avatar';
import Link from 'next/link';
import DropDownSettings from '@/app/_components/HeaderSettingsMenu';
import DropDownReports from '@/app/_components/HeaderReportMenu';
import { useTranslation } from 'react-i18next';
import DropDownReportsMinistry from './HeaderReportMenuMinistry';
import { toast } from 'react-toastify';
import { signOut } from '@/auth';
import { GetSystemStatus } from '@/lib/actions';

const Header = ({ locale, session }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const { t } = useTranslation('translation');
  const [firstApproval, setFirstApproval] = useState(false);

  const getSystemVars = async () => {
    const currentYear = new Date().getFullYear();

    const response = await GetSystemStatus(currentYear);
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        signOut();
      } else if (status === 403) {
        toast.error('dontHavePermission');
      } else if (status === 200) {
        setFirstApproval(responseBody?.first_approved);
      } else {
        toast.error(t('contactAdmin'));
      }
    }
  };
  useEffect(() => {
    if (session.user.permissions.includes('12')) {
      getSystemVars();
    }
  }, []);
  return (
    <div className="w-full bg-primary-darkGreen px-2 text-white">
      <div className="flex items-center justify-between py-2 gap-5">
        {/* Logo and Title */}
        <div className="flex items-center gap-4 overflow-hidden rounded-md hover:opacity-[0.8]">
          <Link href={'/'}>
            <Image src="/Logo.png" width={50} height={50} alt="logo" />
          </Link>
        </div>

        {/* Burger Menu Button */}
        <button
          className="lg:hidden text-white focus:outline-none"
          onClick={toggleMenu}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-12 w-8/12 ">
          {session.user.isAdmin && (
            <Link
              href="/users"
              className="text-base hover:text-secondary-darkGold"
            >
              {t('users')}
            </Link>
          )}
          {(session.user.permissions.includes('3') ||
            session.user.permissions.includes('4') ||
            session.user.permissions.includes('5') ||
            session.user.permissions.includes('11') ||
            session.user.isAdmin) && <DropDownSettings user={session.user} />}
          {(session.user.permissions.includes('2') || session.user.isAdmin) && (
            <Link
              href="/accepted-students"
              className="text-base hover:text-secondary-darkGold"
            >
              {t('acceptedStudents')}
            </Link>
          )}
          {(session.user.permissions.includes('6') || session.user.isAdmin) && (
            <Link
              href="/processing-transfers"
              className="text-base hover:text-secondary-darkGold"
            >
              {t('processingTransfers')}
            </Link>
          )}
          {((session.user.permissions.includes('12') && firstApproval) ||
            session.user.isAdmin) && (
            <Link
              href="/final-result"
              className="text-base hover:text-secondary-darkGold"
            >
              {t('finalListOfTransfers')}
            </Link>
          )}
          {(session.user.permissions.includes('7') || session.user.isAdmin) && (
            <Link
              href="/objected-students"
              className="text-base hover:text-secondary-darkGold"
            >
              {t('addObjectors')}
            </Link>
          )}
          {(session.user.permissions.includes('8') || session.user.isAdmin) && (
            <Link
              href="/wrong-choices"
              className="text-base hover:text-secondary-darkGold"
            >
              {t('handleBadChoice')}
            </Link>
          )}
          {(session.user.permissions.includes('9') || session.user.isAdmin) && (
            <Link
              href="/records"
              className="text-base hover:text-secondary-darkGold"
            >
              {t('theRecord')}
            </Link>
          )}
          {(session.user.permissions.includes('10') ||
            session.user.isAdmin) && <DropDownReports />}

          {session.user.permissions.includes('12') && firstApproval && (
            <DropDownReportsMinistry />
          )}
        </div>

        <Avatar t={t} locale={locale} />
      </div>

      {/* Mobile and Tablet Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-primary-darkGreen flex flex-col gap-2 py-2">
          <Link href="#" className="text-base hover:text-secondary-darkGold">
            {t('users')}
          </Link>
          <DropDownSettings />
          <Link href="#" className="text-base hover:text-secondary-darkGold">
            {t('acceptedStudents')}
          </Link>
          <Link href="#" className="text-base hover:text-secondary-darkGold">
            {t('processingTransfers')}
          </Link>
          <Link href="#" className="text-base hover:text-secondary-darkGold">
            {t('addObjectors')}
          </Link>
          <Link href="#" className="text-base hover:text-secondary-darkGold">
            {t('handleBadChoice')}
          </Link>
          <Link href="#" className="text-base hover:text-secondary-darkGold">
            {t('theRecord')}
          </Link>
          <DropDownReports />
        </div>
      )}
    </div>
  );
};

export default Header;
