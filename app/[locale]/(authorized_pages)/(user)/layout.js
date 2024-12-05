import { notFound } from 'next/navigation';
import i18nConfig from '@/i18nConfig';
import { dir } from 'i18next';
import TranslationsProvider from '@/app/_components/TranslationsProvider';
import initTranslations from '@/app/i18n';
import '@/app/styles/globals.css';
import Header from '@/app/_components/Header';

const i18nNameSpaces = ['translation'];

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
        <body className={'h-full w-full bg-primary-bgPage '}>
          <Header locale={locale} />
          <main className="w-full min-h-screen">{children}</main>
        </body>
      </TranslationsProvider>
    </html>
  );
};

export default RootLayout;
