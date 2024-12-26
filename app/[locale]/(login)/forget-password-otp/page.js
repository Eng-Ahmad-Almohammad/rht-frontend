import LanguageChanger from '@/app/_components/login/LanguageChanger';
import ForgetPasswordForm from '@/app/_components/login/ForgetPasswordForm';
import initTranslations from '@/app/i18n';
import Image from 'next/image';
import { ToastContainer } from 'react-toastify';

const Page = async ({ params }) => {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['translation']);
  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden lg:flex min-h-screen">
        {/* Form Section */}
        <div className="w-3/12 flex justify-center items-center flex-col relative min-w-[400px]">
          {/* Conditionally render position based on language direction */}
          <div className="flex justify-between w-full absolute top-0 right-0 left-0">
            <div className="flex-grow">
              <LanguageChanger />
            </div>
          </div>
          <div className="h-9/12 flex justify-center items-center">
            <ForgetPasswordForm />
          </div>
        </div>
        {/* Image Section */}
        <div className="w-9/12 h-screen relative">
          <Image
            src="/king.png"
            alt="King"
            layout="fill"
            objectFit="cover"
            priority
          />
          <h1 className="absolute text-center top-[10%] left-[54%] transform -translate-x-1/2 -translate-y-1/2 text-white text-4xl min-w-[520px]">
            {t('mainTitle')}
          </h1>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex lg:hidden flex-col items-center justify-center min-h-screen">
        <div className="h-3/12 flex justify-between w-full absolute top-0 right-0 left-0">
          <LanguageChanger />
        </div>
        <div className="h-9/12 flex justify-center items-center">
          <ForgetPasswordForm />
        </div>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default Page;
