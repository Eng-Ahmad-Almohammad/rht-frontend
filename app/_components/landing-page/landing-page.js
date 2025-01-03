'use client';

import Image from 'next/image';
import { useTranslation } from 'react-i18next';

const LandingPage = ({ user }) => {
  const { t, i18n } = useTranslation(['translation']);
  const language = i18n.language;

  return (
    <div className="bg-primary-bgPage text-center ">
      <div
        data-aos="fade-left"
        className="flex items-center justify-around bg-primary-bgPage py-6"
      >
        <div
          data-aos="fade-right"
          className="flex items-center  bg-white shadow-lg rounded-lg p-6  h-[30vh] w-[60vw]"
        >
          <div
            data-aos="fade-left"
            data-aos-delay="100"
            className=" h-full relative content-center w-[300px]"
          >
            {user.rankCode !== '01' ? (
              <Image
                src={`/ranks/${user.rankCode}.png`}
                alt="Rank"
                width={100}
                height={100}
                className="m-auto"
                style={{ objectFit: 'contain' }}
              />
            ) : (
              ''
            )}
          </div>
          <div className="ml-6 flex-1">
            <h1 data-aos="fade-right" className="text-4xl font-bold p-4">
              {language === 'ar' ? user.arabicName : user.englishName}
            </h1>
            <h2
              data-aos="fade-right"
              data-aos-delay="100"
              className="pb-4 text-2xl font-semibold"
            >
              {t('militaryRank')} :{' '}
              {language === 'ar' ? user.arabicRank : user.englishRank}
            </h2>
            <p
              data-aos="fade-right"
              data-aos-delay="200"
              className="text-lg pb-6 text-gray-600"
            >
              {t('welcomemsg')}
            </p>
          </div>
        </div>
      </div>
      <div className="w-full text-primary-darkGreen overflow-hidden content-center h-[34vh]">
        <h2
          data-aos="fade-right"
          data-aos-delay="100"
          data-aos-duration="1000"
          className="text-6xl font-bold mt-14 drop-shadow-lg p-5"
        >
          {t('landingWelcome')}
        </h2>
        {/* <h2
          data-aos="fade-right"
          data-aos-delay="200"
          data-aos-duration="1000"
          className="text-3xl font-bold my-2 mr-20 drop-shadow-lg"
        >
          {t('landingTo')}
        </h2>
        <h2
          data-aos="fade-right"
          data-aos-delay="300"
          data-aos-duration="1000"
          className="text-6xl font-bold drop-shadow-lg h-[68px]"
        >
          {t('landingMsg')}
        </h2> */}
      </div>
    </div>
  );
};

export default LandingPage;
