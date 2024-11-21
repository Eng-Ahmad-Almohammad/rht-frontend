import LanguageChanger from '@/app/components/LanguageChanger';
import initTranslations from '@/app/i18n';

const Page = async ({ params }) => {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['home']);
  return (
    <>
      <h1>{t('hello')}</h1>
      <LanguageChanger />
    </>
  );
};

export default Page;
