'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Table from '@/app/_components/Table';
import { toast, ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { GetUsersData } from '@/lib/actions';
import 'react-toastify/dist/ReactToastify.css';
import Loading from '@/app/_components/Loading';
import { signOut } from 'next-auth/react';

const Page = () => {
  let x = {
    count: 8847,
    next: 'http://localhost:8000/api/v1/objection-students/list/?page=2',
    previous: null,
    results: [
      {
        national_number: '2001266729',
        choice_one: {
          id: 'cdf114c2-fb47-4771-9500-4587796ea221',
          name_ar: 'التمريض / ذكور وإناث',
          name_en: 'التمريض / ذكور وإناث',
          university: 'ab8cb4d3-b170-425c-a7f4-6a6938c32c4e'
        },
        choice_two: {
          id: '74e3768d-0379-4dcc-aa27-5b31438ac8ff',
          name_ar: 'العلوم الطبية المخبرية',
          name_en: 'العلوم الطبية المخبرية',
          university: 'ab8cb4d3-b170-425c-a7f4-6a6938c32c4e'
        },
        choice_three: {
          id: '73ef466c-ab62-409d-8b01-447749a45852',
          name_ar: 'الكيمياء',
          name_en: 'الكيمياء',
          university: 'ab8cb4d3-b170-425c-a7f4-6a6938c32c4e'
        },
        choice_four: {
          id: 'f5175b7a-4c73-4efe-9f92-00b6e6d2fa41',
          name_ar: 'العلوم الحياتية',
          name_en: 'العلوم الحياتية',
          university: 'ab8cb4d3-b170-425c-a7f4-6a6938c32c4e'
        },
        accepted_student: {
          id: '6cc3dd91-d61b-4e73-8828-33393aa765a7',
          certificate_type: {
            id: '23476260-6bb9-47dc-abf3-2fa41554d7e6',
            created_date: '2024-12-08T16:06:33.537545+03:00',
            updated_date: '2024-12-08T16:06:33.537545+03:00',
            code: '336',
            name_ar: 'شهادة اردنية/ دورة صيفية',
            name_en: 'شهادة اردنية/ دورة صيفية',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          high_school_certificate: null,
          residant_gov: {
            id: '42963301-089b-4825-9f03-3e6e2e1c7938',
            created_date: '2024-12-08T16:06:53.922125+03:00',
            updated_date: '2024-12-08T16:06:53.922125+03:00',
            code: '31',
            name_ar: 'محافظــة الكــــــرك',
            name_en: 'محافظــة الكــــــرك',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          original_gov: {
            id: '42963301-089b-4825-9f03-3e6e2e1c7938',
            created_date: '2024-12-08T16:06:53.922125+03:00',
            updated_date: '2024-12-08T16:06:53.922125+03:00',
            code: '31',
            name_ar: 'محافظــة الكــــــرك',
            name_en: 'محافظــة الكــــــرك',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          university: {
            id: 'b7a850c8-af78-46c9-8912-46c95e1eb5e3',
            name_ar: 'الجامعة الهاشمية',
            name_en: 'الجامعة الهاشمية'
          },
          major: {
            id: 'df671cc2-7626-4d33-8bf9-f332c2a2539b',
            name_ar: 'التصوير الطبي والاشعاعي',
            name_en: 'التصوير الطبي والاشعاعي',
            university: 'b7a850c8-af78-46c9-8912-46c95e1eb5e3'
          },
          religion: {
            id: '3bb14d6e-786a-4e23-ba95-384b41d4c5be',
            created_date: '2024-12-08T16:06:33.409627+03:00',
            updated_date: '2024-12-08T16:06:33.409627+03:00',
            code: '1',
            name_ar: 'مسلم',
            name_en: 'مسلم',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          gender: {
            id: 'bd8714f7-d3a6-40fe-ae73-5ccfc56b153e',
            created_date: '2024-12-08T16:06:33.398611+03:00',
            updated_date: '2024-12-08T16:06:33.398611+03:00',
            code: '2',
            name_ar: 'انثى',
            name_en: 'انثى',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          year: 2024,
          get_at: '2024-12-08T16:07:47.592946+03:00',
          national_number: '2001266729',
          full_name_ar: 'مقادير عمر ابراهيم الطراونه',
          full_name_en: 'مقادير عمر ابراهيم الطراونه',
          score: '7925',
          beneficiary: 'عمر ابراهيم عبد الرحمن الطراونه',
          phone_number: '795750149',
          son_of_martyr: false,
          get_by: '5dbc825c-e5bc-49f0-ba5b-f5f9a399745f'
        }
      },
      {
        national_number: '2001246198',
        choice_one: {
          id: 'fa8dd4b0-bfc9-46cb-8a8f-3f5c9e736aa1',
          name_ar: 'علم الحاسوب',
          name_en: 'علم الحاسوب',
          university: 'f941a998-266c-4a1e-bd0b-bb34f02e3ddd'
        },
        choice_two: {
          id: '8bd27178-db21-4c23-aefc-395ba4aba8d2',
          name_ar: 'التمريض / ذكور',
          name_en: 'التمريض / ذكور',
          university: '9461a56e-a54d-446a-b295-fde888760a4a'
        },
        choice_three: {
          id: '900ab42f-393d-4a24-9244-17c10ab1cec2',
          name_ar: 'التمريض / ذكور',
          name_en: 'التمريض / ذكور',
          university: '4c0dcb60-8cc9-4d69-9480-824556e7f86e'
        },
        choice_four: {
          id: '3eb2168f-67e0-4040-a1fe-7d20683a7d01',
          name_ar: 'العلاج الطبيعي',
          name_en: 'العلاج الطبيعي',
          university: '9461a56e-a54d-446a-b295-fde888760a4a'
        },
        accepted_student: {
          id: 'fb4e022a-5aa1-4b50-8258-57bdeb93f68f',
          certificate_type: {
            id: '23476260-6bb9-47dc-abf3-2fa41554d7e6',
            created_date: '2024-12-08T16:06:33.537545+03:00',
            updated_date: '2024-12-08T16:06:33.537545+03:00',
            code: '336',
            name_ar: 'شهادة اردنية/ دورة صيفية',
            name_en: 'شهادة اردنية/ دورة صيفية',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          high_school_certificate: null,
          residant_gov: {
            id: '352cbcc3-b914-4570-8245-5f0f9a23fe1f',
            created_date: '2024-12-08T16:06:53.868889+03:00',
            updated_date: '2024-12-08T16:06:53.868889+03:00',
            code: '21',
            name_ar: 'محافظــة اربـــــــــد',
            name_en: 'محافظــة اربـــــــــد',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          original_gov: {
            id: '352cbcc3-b914-4570-8245-5f0f9a23fe1f',
            created_date: '2024-12-08T16:06:53.868889+03:00',
            updated_date: '2024-12-08T16:06:53.868889+03:00',
            code: '21',
            name_ar: 'محافظــة اربـــــــــد',
            name_en: 'محافظــة اربـــــــــد',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          university: {
            id: 'b4d50cc1-8a17-43dc-a5d8-00de1ad8a2d7',
            name_ar: 'جامعة اليرموك',
            name_en: 'جامعة اليرموك'
          },
          major: {
            id: '73278939-a4bf-4b81-b107-1016360e428f',
            name_ar: 'العلوم الحياتية',
            name_en: 'العلوم الحياتية',
            university: 'b4d50cc1-8a17-43dc-a5d8-00de1ad8a2d7'
          },
          religion: {
            id: '3bb14d6e-786a-4e23-ba95-384b41d4c5be',
            created_date: '2024-12-08T16:06:33.409627+03:00',
            updated_date: '2024-12-08T16:06:33.409627+03:00',
            code: '1',
            name_ar: 'مسلم',
            name_en: 'مسلم',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          gender: {
            id: 'f0a0c0a7-01ea-4453-a9b5-e673e6551519',
            created_date: '2024-12-08T16:06:33.385603+03:00',
            updated_date: '2024-12-08T16:06:33.385603+03:00',
            code: '1',
            name_ar: 'ذكر',
            name_en: 'ذكر',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          year: 2024,
          get_at: '2024-12-08T16:07:41.881125+03:00',
          national_number: '2001246198',
          full_name_ar: 'عون عبد المنعم قاسم الهزايمه',
          full_name_en: 'عون عبد المنعم قاسم الهزايمه',
          score: '8080',
          beneficiary: 'عبد المنعم قاسم محمد الهزايمه',
          phone_number: '770622059',
          son_of_martyr: false,
          get_by: '5dbc825c-e5bc-49f0-ba5b-f5f9a399745f'
        }
      },
      {
        national_number: '2001293876',
        choice_one: {
          id: 'c584a0ec-ff4e-485c-b3b4-62b65a53a69d',
          name_ar: 'معلم الصف / إناث',
          name_en: 'معلم الصف / إناث',
          university: 'b4d50cc1-8a17-43dc-a5d8-00de1ad8a2d7'
        },
        choice_two: {
          id: 'ddc415e1-35af-40c2-844f-ca7d21ae5b13',
          name_ar: 'علوم الرياضة',
          name_en: 'علوم الرياضة',
          university: 'b4d50cc1-8a17-43dc-a5d8-00de1ad8a2d7'
        },
        choice_three: {
          id: '783aa461-c48a-47f5-b956-8d1b011e6d3b',
          name_ar: 'الادارة السياحية',
          name_en: 'الادارة السياحية',
          university: 'b4d50cc1-8a17-43dc-a5d8-00de1ad8a2d7'
        },
        choice_four: null,
        accepted_student: {
          id: 'ca34f694-f598-4291-b0bd-dfb5c6edfec5',
          certificate_type: {
            id: '23476260-6bb9-47dc-abf3-2fa41554d7e6',
            created_date: '2024-12-08T16:06:33.537545+03:00',
            updated_date: '2024-12-08T16:06:33.537545+03:00',
            code: '336',
            name_ar: 'شهادة اردنية/ دورة صيفية',
            name_en: 'شهادة اردنية/ دورة صيفية',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          high_school_certificate: null,
          residant_gov: {
            id: '352cbcc3-b914-4570-8245-5f0f9a23fe1f',
            created_date: '2024-12-08T16:06:53.868889+03:00',
            updated_date: '2024-12-08T16:06:53.868889+03:00',
            code: '21',
            name_ar: 'محافظــة اربـــــــــد',
            name_en: 'محافظــة اربـــــــــد',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          original_gov: {
            id: '352cbcc3-b914-4570-8245-5f0f9a23fe1f',
            created_date: '2024-12-08T16:06:53.868889+03:00',
            updated_date: '2024-12-08T16:06:53.868889+03:00',
            code: '21',
            name_ar: 'محافظــة اربـــــــــد',
            name_en: 'محافظــة اربـــــــــد',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          university: {
            id: 'b4d50cc1-8a17-43dc-a5d8-00de1ad8a2d7',
            name_ar: 'جامعة اليرموك',
            name_en: 'جامعة اليرموك'
          },
          major: {
            id: '497a7305-1902-400b-a641-094057b30d2b',
            name_ar: 'الآثار',
            name_en: 'الآثار',
            university: 'b4d50cc1-8a17-43dc-a5d8-00de1ad8a2d7'
          },
          religion: {
            id: '3bb14d6e-786a-4e23-ba95-384b41d4c5be',
            created_date: '2024-12-08T16:06:33.409627+03:00',
            updated_date: '2024-12-08T16:06:33.409627+03:00',
            code: '1',
            name_ar: 'مسلم',
            name_en: 'مسلم',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          gender: {
            id: 'bd8714f7-d3a6-40fe-ae73-5ccfc56b153e',
            created_date: '2024-12-08T16:06:33.398611+03:00',
            updated_date: '2024-12-08T16:06:33.398611+03:00',
            code: '2',
            name_ar: 'انثى',
            name_en: 'انثى',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          year: 2024,
          get_at: '2024-12-08T16:07:37.958403+03:00',
          national_number: '2001293876',
          full_name_ar: 'سدين احمد ساري عبد الرحيم',
          full_name_en: 'سدين احمد ساري عبد الرحيم',
          score: '7710',
          beneficiary: 'احمد ساري حامد عبد الرحيم',
          phone_number: '795416520',
          son_of_martyr: false,
          get_by: '5dbc825c-e5bc-49f0-ba5b-f5f9a399745f'
        }
      },
      {
        national_number: '2001337635',
        choice_one: {
          id: '64a843cb-3552-463a-aef9-c12bb8f8b49b',
          name_ar: 'اللغة العربية وآدابها',
          name_en: 'اللغة العربية وآدابها',
          university: 'b4d50cc1-8a17-43dc-a5d8-00de1ad8a2d7'
        },
        choice_two: {
          id: 'bdc1c56f-992b-4502-9bb5-6e99efd62170',
          name_ar: 'اللغة الانجليزية واللغويات',
          name_en: 'اللغة الانجليزية واللغويات',
          university: '9461a56e-a54d-446a-b295-fde888760a4a'
        },
        choice_three: {
          id: '68234b0b-3f1c-464d-a021-6614cc89dd74',
          name_ar: 'الارشاد النفسي والتربوي',
          name_en: 'الارشاد النفسي والتربوي',
          university: '1f2838b1-ad54-4509-8053-93778e15c765'
        },
        choice_four: {
          id: 'f433c700-6e1f-411d-8048-6d790feae17a',
          name_ar: 'التربية المهنية',
          name_en: 'التربية المهنية',
          university: 'f941a998-266c-4a1e-bd0b-bb34f02e3ddd'
        },
        accepted_student: {
          id: '240b9f49-800e-47ed-b6bc-a4e7ecd1dcd3',
          certificate_type: {
            id: '23476260-6bb9-47dc-abf3-2fa41554d7e6',
            created_date: '2024-12-08T16:06:33.537545+03:00',
            updated_date: '2024-12-08T16:06:33.537545+03:00',
            code: '336',
            name_ar: 'شهادة اردنية/ دورة صيفية',
            name_en: 'شهادة اردنية/ دورة صيفية',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          high_school_certificate: null,
          residant_gov: {
            id: '352cbcc3-b914-4570-8245-5f0f9a23fe1f',
            created_date: '2024-12-08T16:06:53.868889+03:00',
            updated_date: '2024-12-08T16:06:53.868889+03:00',
            code: '21',
            name_ar: 'محافظــة اربـــــــــد',
            name_en: 'محافظــة اربـــــــــد',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          original_gov: {
            id: 'b06a4a03-c974-487e-ba44-97a86d360374',
            created_date: '2024-12-08T16:06:53.777639+03:00',
            updated_date: '2024-12-08T16:06:53.777639+03:00',
            code: '11',
            name_ar: 'محافظــة عمـــــــان',
            name_en: 'محافظــة عمـــــــان',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          university: null,
          major: null,
          religion: {
            id: '3bb14d6e-786a-4e23-ba95-384b41d4c5be',
            created_date: '2024-12-08T16:06:33.409627+03:00',
            updated_date: '2024-12-08T16:06:33.409627+03:00',
            code: '1',
            name_ar: 'مسلم',
            name_en: 'مسلم',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          gender: {
            id: 'bd8714f7-d3a6-40fe-ae73-5ccfc56b153e',
            created_date: '2024-12-08T16:06:33.398611+03:00',
            updated_date: '2024-12-08T16:06:33.398611+03:00',
            code: '2',
            name_ar: 'انثى',
            name_en: 'انثى',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          year: 2024,
          get_at: '2024-12-08T16:07:35.369187+03:00',
          national_number: '2001337635',
          full_name_ar: 'رغد سميح محمد بني  مفرج',
          full_name_en: 'رغد سميح محمد بني  مفرج',
          score: '6650',
          beneficiary: 'سميح محمد احمد بني مفرج',
          phone_number: '776914121',
          son_of_martyr: false,
          get_by: '5dbc825c-e5bc-49f0-ba5b-f5f9a399745f'
        }
      },
      {
        national_number: '2001342586',
        choice_one: {
          id: '16bb5012-33c1-4ff2-8697-1dd16ff4aee5',
          name_ar: 'الانتاج النباتي',
          name_en: 'الانتاج النباتي',
          university: '9461a56e-a54d-446a-b295-fde888760a4a'
        },
        choice_two: {
          id: '16bb5012-33c1-4ff2-8697-1dd16ff4aee5',
          name_ar: 'الانتاج النباتي',
          name_en: 'الانتاج النباتي',
          university: '9461a56e-a54d-446a-b295-fde888760a4a'
        },
        choice_three: {
          id: '16bb5012-33c1-4ff2-8697-1dd16ff4aee5',
          name_ar: 'الانتاج النباتي',
          name_en: 'الانتاج النباتي',
          university: '9461a56e-a54d-446a-b295-fde888760a4a'
        },
        choice_four: null,
        accepted_student: {
          id: 'cc0e197f-93e7-402e-bd35-19fbe1cd57bd',
          certificate_type: {
            id: '23476260-6bb9-47dc-abf3-2fa41554d7e6',
            created_date: '2024-12-08T16:06:33.537545+03:00',
            updated_date: '2024-12-08T16:06:33.537545+03:00',
            code: '336',
            name_ar: 'شهادة اردنية/ دورة صيفية',
            name_en: 'شهادة اردنية/ دورة صيفية',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          high_school_certificate: null,
          residant_gov: {
            id: '352cbcc3-b914-4570-8245-5f0f9a23fe1f',
            created_date: '2024-12-08T16:06:53.868889+03:00',
            updated_date: '2024-12-08T16:06:53.868889+03:00',
            code: '21',
            name_ar: 'محافظــة اربـــــــــد',
            name_en: 'محافظــة اربـــــــــد',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          original_gov: {
            id: '352cbcc3-b914-4570-8245-5f0f9a23fe1f',
            created_date: '2024-12-08T16:06:53.868889+03:00',
            updated_date: '2024-12-08T16:06:53.868889+03:00',
            code: '21',
            name_ar: 'محافظــة اربـــــــــد',
            name_en: 'محافظــة اربـــــــــد',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          university: {
            id: '9461a56e-a54d-446a-b295-fde888760a4a',
            name_ar: 'جامعة العلوم والتكنولوجيا الأردنية',
            name_en: 'جامعة العلوم والتكنولوجيا الأردنية'
          },
          major: {
            id: 'ffe85c80-b63e-4d18-ab26-e7353ad679fb',
            name_ar: 'التربة والري',
            name_en: 'التربة والري',
            university: '9461a56e-a54d-446a-b295-fde888760a4a'
          },
          religion: {
            id: '3bb14d6e-786a-4e23-ba95-384b41d4c5be',
            created_date: '2024-12-08T16:06:33.409627+03:00',
            updated_date: '2024-12-08T16:06:33.409627+03:00',
            code: '1',
            name_ar: 'مسلم',
            name_en: 'مسلم',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          gender: {
            id: 'bd8714f7-d3a6-40fe-ae73-5ccfc56b153e',
            created_date: '2024-12-08T16:06:33.398611+03:00',
            updated_date: '2024-12-08T16:06:33.398611+03:00',
            code: '2',
            name_ar: 'انثى',
            name_en: 'انثى',
            year: 2024,
            created_by: null,
            updated_by: null
          },
          year: 2024,
          get_at: '2024-12-08T16:07:37.345661+03:00',
          national_number: '2001342586',
          full_name_ar: 'ندى احمد عبد الله طوارشه',
          full_name_en: 'ندى احمد عبد الله طوارشه',
          score: '8440',
          beneficiary: 'احمد عبد الله محمد طوارشه',
          phone_number: '772086376',
          son_of_martyr: false,
          get_by: '5dbc825c-e5bc-49f0-ba5b-f5f9a399745f'
        }
      }
    ]
  };
  const [users, setUsers] = useState([]);
  const validations = 'translation';
  const { t } = useTranslation(['translation']);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const locale = i18n.language;

  const parseData = data => {
    const parsedData = [];
    data.map(v => {
      parsedData.push([
        '',
        v.national_number,
        locale === 'ar'
          ? v?.accepted_student?.full_name_ar
          : v?.accepted_student?.full_name_en,
        locale === 'ar'
          ? v?.accepted_student?.original_gov?.name_ar
          : v?.accepted_student?.original_gov?.name_en,
        v?.accepted_student?.phone_number,
        locale === 'ar'
          ? v?.accepted_student?.residant_gov?.name_ar
          : v?.accepted_student?.residant_gov?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.high_school_certificate?.name_ar
          : v?.accepted_student?.high_school_certificate?.name_en,
        v?.accepted_student?.score,
        locale === 'ar'
          ? v?.accepted_student?.university?.name_ar
          : v?.accepted_student?.university?.name_en,
        locale === 'ar'
          ? v?.accepted_student?.major?.name_ar
          : v?.accepted_student?.major?.name_en,
        locale === 'ar' ? v?.choice_one?.name_ar : v?.choice_one?.name_en,
        locale === 'ar' ? v?.choice_two?.name_ar : v?.choice_two?.name_en,
        locale === 'ar' ? v?.choice_three?.name_ar : v?.choice_three?.name_en,
        locale === 'ar' ? v?.choice_four?.name_ar : v?.choice_four?.name_en
      ]);
      setUsers(parsedData);
    });
    return parsedData;
  };

  const fetchUserData = async () => {
    // const response = await GetUsersData();
    const response = { status: 200, responseBody: x };
    let parsedData = [];
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 200) {
        setLoading(false);
        const { results } = responseBody;
        parsedData = parseData(results);
      } else if (status === 403) {
        toast.error(t(`${validations}:youDoNotHavePermission`));
      } else {
        toast.error(t(`${validations}:contactAdmin`));
      }
    }
    return { parsedData };
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return (
    <>
      {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <Loading w={'160px'} h={'160px'} />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-12 p-5 gap-4">
            <div className="flex items-center col-span-12 text-secondary-darkGold font-semibold text-2xl my-6">
              <span>
                <Image src="/home.png" width={25} height={25} alt="logo" />
              </span>
              <span className="px-2">{t('objectors')}</span>
            </div>
            <div className="bg-white col-start-1 col-span-12 rounded-md p-3 ">
              <div className="flex flex-row gap-3">
                <input
                  className="w-full p-2 border-collapse border border-gray-300 rounded-t-md"
                  placeholder={t('search')}
                />
                <Link
                  href="/new-objected-student"
                  className="text-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md hover:bg-primary-hoverDarkGreen"
                >
                  {t('create')}
                </Link>
              </div>
              <Table
                rows={users}
                columns={[
                  '',
                  t('nationalNumber'),
                  t('studentName'),
                  t('originGovernorate'),
                  t('phoneNumber'),
                  t('residenceGovernorate'),
                  t('secondaryBranch'),
                  t('studentGPA'),
                  t('acceptedUniversity'),
                  t('acceptedSpecialization'),
                  t('firstOption'),
                  t('secondOption'),
                  t('thirdOption'),
                  t('fourthOption')
                ]}
              />
              <div className="flex justify-end mt-4">
                <nav className="flex items-center space-x-1">
                  <button className="px-3 py-1 bg-gray-200 rounded-md">
                    1
                  </button>
                  <button className="px-3 py-1 bg-gray-100">2</button>
                  <button className="px-3 py-1 bg-gray-100">3</button>
                  <button className="px-3 py-1 bg-gray-100">4</button>
                  <button className="px-3 py-1 bg-gray-100">5</button>
                </nav>
              </div>
            </div>
          </div>
          <ToastContainer
            position="top-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={locale === 'ar'}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </>
      )}
    </>
  );
};

export default Page;
