'use server';

import EditTemplate from '@/app/_components/notification/EditTemplate';

const Page = async ({ params }) => {
  const { id } = await params;

  return <EditTemplate id={id} />;
};

export default Page;
