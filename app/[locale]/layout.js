import { notFound } from 'next/navigation';
import i18nConfig from '@/i18nConfig';
import { dir } from 'i18next';
import TranslationsProvider from '@/app/_components/TranslationsProvider';
import initTranslations from '@/app/i18n';
import '@/app/styles/globals.css';
import 'react-toastify/dist/ReactToastify.css';
import { SessionProvider } from 'next-auth/react';

const i18nNameSpaces = ['translation'];

export const metadata = {
  title: 'RHT',
  description: 'Royal Honor Transfer'
};
export const generateStaticParams = () => {
  return i18nConfig.locales.map(locale => ({ locale }));
};

const RootLayout = async ({ children, params }) => {
  const { locale } = await params;
  if (!i18nConfig.locales.includes(locale)) {
    notFound();
  }
  const { resources } = await initTranslations(locale, i18nNameSpaces);
  return (
    <html lang={locale} dir={dir(locale)} className="h-full w-full">
      <TranslationsProvider
        namespaces={i18nNameSpaces}
        locale={locale}
        resources={resources}
      >
        <body className={'h-full w-full'}>
          <SessionProvider>
            <main className="w-full min-h-screen">{children}</main>
          </SessionProvider>
        </body>
      </TranslationsProvider>
    </html>
  );
};

export default RootLayout;
