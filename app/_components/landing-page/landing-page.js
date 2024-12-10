'use client';

import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import './landing-page.css';

const LandingPage = ({ user }) => {
  const { t } = useTranslation(['translation']);

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div className="bg-primary-bgPage text-center h-[90vh]">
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
            <Image
              src={`/ranks/${user.rankCode}.png`}
              alt="Rank"
              width={100}
              height={100}
              className="m-auto"
              style={{ objectFit: 'contain' }}
            />
          </div>
          <div className="ml-6 flex-1">
            <h1 data-aos="fade-right" className="text-4xl font-bold p-4">
              {user.name}
            </h1>
            <h2
              data-aos="fade-right"
              data-aos-delay="100"
              className="pb-4 text-2xl font-semibold"
            >
              {t('militaryRank')} : {user.rank}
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
      <div className="w-full text-primary-darkGreen overflow-hidden">
        <h2
          data-aos="fade-right"
          data-aos-delay="100"
          data-aos-duration="1000"
          className="text-6xl font-bold mt-14 drop-shadow-lg"
        >
          {t('landingWelcome')}
        </h2>
        <h2
          data-aos="fade-right"
          data-aos-delay="200"
          data-aos-duration="1000"
          className="text-2xl font-bold my-2 mr-20 drop-shadow-lg"
        >
          {t('landingTo')}
        </h2>
        <h2
          data-aos="fade-right"
          data-aos-delay="300"
          data-aos-duration="1000"
          className="text-6xl font-bold drop-shadow-lg"
        >
          {t('landingMsg')}
        </h2>
      </div>
      <svg
        className="waves"
        viewBox="0 24 150 28"
        preserveAspectRatio="none"
        shapeRendering="auto"
      >
        <defs>
          <path
            id="gentle-wave"
            d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
          />
        </defs>
        <g className="parallax">
          <use
            xlinkHref="#gentle-wave"
            x="48"
            y="0"
            fill="rgba(62, 75, 57,0.7)"
          />
          <use
            xlinkHref="#gentle-wave"
            x="48"
            y="3"
            fill="rgba(62, 75, 57,0.5)"
          />
          <use
            xlinkHref="#gentle-wave"
            x="48"
            y="5"
            fill="rgba(255,255,255,0.3)"
          />
          <use
            xlinkHref="#gentle-wave"
            x="48"
            y="7"
            fill="rgba(62, 75, 57,0.8)"
          />
        </g>
      </svg>
    </div>
  );
};

export default LandingPage;
