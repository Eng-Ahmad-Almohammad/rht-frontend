import { notFound } from 'next/navigation';
import i18nConfig from '@/i18nConfig';
import '@/app/styles/globals.css';
import Header from '@/app/_components/Header';
import Waves from '@/app/_components/animations/waves/waves';

const RootLayout = async ({ children, params }) => {
  const { locale } = await params;

  if (!i18nConfig.locales.includes(locale)) {
    notFound();
  }
  return (
    <>
      <Header locale={locale} />
      <>{children}</>
      <div className="h-[137px] w-full static overflow-hidden">
        <Waves
          data-aos="fade-up"
          data-aos-delay="300"
          data-aos-duration="500"
          data-aos-offset="0"
        />
      </div>
    </>
  );
};

export default RootLayout;
