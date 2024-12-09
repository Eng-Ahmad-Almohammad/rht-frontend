import { notFound } from 'next/navigation';
import i18nConfig from '@/i18nConfig';
import '@/app/styles/globals.css';
import Header from '@/app/_components/Header';

const RootLayout = async ({ children, params }) => {
  const { locale } = await params;

  if (!i18nConfig.locales.includes(locale)) {
    notFound();
  }
  return (
    <>
      <Header locale={locale} />
      {children}
    </>
  );
};

export default RootLayout;
