import '@/app/styles/globals.css';
import UniversityList from '@/app/_components/similar-majors/UniversitiesMenu';
import Image from 'next/image';
import initTranslations from '@/app/i18n';

const RootLayout = async ({ children, params }) => {
  const { locale, id } = await params;
  const { t } = await initTranslations(locale, ['translation']);

  return (
    <div className="grid grid-cols-12 p-5 gap-4">
      <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
        <span>
          <Image src="/home.png" width={25} height={25} alt="logo" />
        </span>
        <span className="px-2">{t('similarMajorsPageTitle')}</span>
      </div>
      <div
        className="bg-white col-start-1 col-span-12 rounded-md overflow-hidden flex h-[600px] min-w-[250px]"
        dir="ltr"
      >
        <UniversityList />
        {children}
      </div>
    </div>
  );
};

export default RootLayout;
