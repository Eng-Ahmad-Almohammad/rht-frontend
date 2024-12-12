'use server';

import ProcessingSetting from '@/app/_components/processing/processing-setting';

const response = [
  {
    id: '003a6493-d96c-45a2-b9ba-500c4053df5c',
    name_ar: 'جامعة البلقاء التطبيقية / كلية الاميرة عالية / إناث',
    majors: [
      {
        id: '18a2917f-3480-4436-a92b-6a7af9b6f76c',
        name_ar: 'اللغة العربية وآدابها',
        university: 'جامعة البلقاء التطبيقية / كلية الاميرة عالية / إناث',
        process_settings: [
          {
            id: '0961109e-7c3d-47a9-974b-2e2c7d4a6ee9',
            total_seats_seat: 0,
            year: 2024,
            certificate_type: 3,
            process_governorates: [
              {
                governorate: {
                  id: '02291e70-8f06-4855-81db-74a67c3bd647',
                  name_ar: 'محافظــة عجلـــــون'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '141ec212-ee0f-473f-b81f-db9d1b8633cd',
                  name_ar: 'محافظــة عمـــــــان'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '178fedca-565b-4c04-b311-9d1775667849',
                  name_ar: 'خارج محافظات المملكة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '368fdfa8-417f-485d-8ff2-e2ab9f2935a5',
                  name_ar: 'خارج محافظات المملكة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '38a49d49-479d-41ab-b4d8-1063106a0643',
                  name_ar: 'محافظــة البلقـــــــاء'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '4a1cbb2f-bb07-4320-9056-da45126632a3',
                  name_ar: 'محافظــة مادبــــــــا'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '69cfba87-e8ba-4e9d-ab59-31893ba81739',
                  name_ar: 'محافظــة المفـــــرق'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '748e21d3-b9ef-4bd2-b8a0-7cb09110c296',
                  name_ar: 'البادية'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '78609bf4-0cd8-4ca1-822a-167bcf0091a8',
                  name_ar: 'غير محدد'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '9557b4a6-dd48-4b93-baab-7c57e4e146ba',
                  name_ar: 'محافظــة الزرقـــــاء'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '97ac54de-da08-4b7b-a825-353bd8dc66f0',
                  name_ar: 'خارج محافظات المملكة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'af3789aa-e878-459f-969b-1a240b4e310f',
                  name_ar: 'محافظــة العقبــــــــة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'af5477b8-cc8c-4d28-95eb-3fd2bf81f0d9',
                  name_ar: 'محافظــة جـــــــرش'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'b4583132-0fd0-405b-a169-e96bf09d8016',
                  name_ar: 'محافظــة معــــــــان'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'b9527a39-7392-4a3b-8364-f913df5acffa',
                  name_ar: 'محافظــة الكــــــرك'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'beba3054-33a7-4c0d-8e4f-a375f2d60d5d',
                  name_ar: 'محافظــة الطفيلـــــة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'becc9da1-d822-4bf8-88d7-e1435039a4ea',
                  name_ar: 'محافظــة اربـــــــــد'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'cdd0fd61-5f6d-45b9-b84c-c26aef03ab0d',
                  name_ar: 'الضفة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              }
            ]
          }
        ]
      },
      {
        id: '18a2917f-3480-4436-a92b-6a7af9b6f762c',
        name_ar: 'Test',
        university: 'جامعة البلقاء التطبيقية / كلية الاميرة عالية / إناث',
        process_settings: [
          {
            id: '0961109e-7c3d-47a9-974b-2e2c7d4a6ee9',
            total_seats_seat: 0,
            year: 2024,
            certificate_type: 3,
            process_governorates: [
              {
                governorate: {
                  id: '02291e70-8f06-4855-81db-74a67c3bd647',
                  name_ar: 'محافظــة عجلـــــون'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '141ec212-ee0f-473f-b81f-db9d1b8633cd',
                  name_ar: 'محافظــة عمـــــــان'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '178fedca-565b-4c04-b311-9d1775667849',
                  name_ar: 'خارج محافظات المملكة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '368fdfa8-417f-485d-8ff2-e2ab9f2935a5',
                  name_ar: 'خارج محافظات المملكة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '38a49d49-479d-41ab-b4d8-1063106a0643',
                  name_ar: 'محافظــة البلقـــــــاء'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '4a1cbb2f-bb07-4320-9056-da45126632a3',
                  name_ar: 'محافظــة مادبــــــــا'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '69cfba87-e8ba-4e9d-ab59-31893ba81739',
                  name_ar: 'محافظــة المفـــــرق'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '748e21d3-b9ef-4bd2-b8a0-7cb09110c296',
                  name_ar: 'البادية'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '78609bf4-0cd8-4ca1-822a-167bcf0091a8',
                  name_ar: 'غير محدد'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '9557b4a6-dd48-4b93-baab-7c57e4e146ba',
                  name_ar: 'محافظــة الزرقـــــاء'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: '97ac54de-da08-4b7b-a825-353bd8dc66f0',
                  name_ar: 'خارج محافظات المملكة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'af3789aa-e878-459f-969b-1a240b4e310f',
                  name_ar: 'محافظــة العقبــــــــة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'af5477b8-cc8c-4d28-95eb-3fd2bf81f0d9',
                  name_ar: 'محافظــة جـــــــرش'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'b4583132-0fd0-405b-a169-e96bf09d8016',
                  name_ar: 'محافظــة معــــــــان'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'b9527a39-7392-4a3b-8364-f913df5acffa',
                  name_ar: 'محافظــة الكــــــرك'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'beba3054-33a7-4c0d-8e4f-a375f2d60d5d',
                  name_ar: 'محافظــة الطفيلـــــة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'becc9da1-d822-4bf8-88d7-e1435039a4ea',
                  name_ar: 'محافظــة اربـــــــــد'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              },
              {
                governorate: {
                  id: 'cdd0fd61-5f6d-45b9-b84c-c26aef03ab0d',
                  name_ar: 'الضفة'
                },
                percentage: 0.0,
                seat_for_governorate: 0
              }
            ]
          }
        ]
      }
    ]
  }
];

const ProcessingSettingPage = () => {
  return <ProcessingSetting processingData={response} />;
};

export default ProcessingSettingPage;
