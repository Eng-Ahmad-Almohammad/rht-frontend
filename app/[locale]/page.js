import initTranslations from '@/app/i18n';
import Header from '@/app/_components/Header';

const Page = async ({ params }) => {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['home']);
  return (
    <>
      <Header />
      <h1>{t('hello')}</h1>
    </>
  );
};

export default Page;
