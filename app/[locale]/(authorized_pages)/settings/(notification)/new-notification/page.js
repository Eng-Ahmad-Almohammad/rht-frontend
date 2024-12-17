/* eslint-disable no-unused-vars */
'use client';
import { useTranslation } from 'react-i18next';

const Page = () => {
  const { t } = useTranslation(['translation']);
  const validations = 'translation';
  const { i18n } = useTranslation();
  const locale = i18n.language;

  return <dev>sss</dev>;
};

export default Page;
