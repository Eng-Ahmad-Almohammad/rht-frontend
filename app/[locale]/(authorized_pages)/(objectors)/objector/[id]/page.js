'use server';

import EditUser from '@/app/_components/user/EditUser';

const Page = async ({ params }) => {
  const { id } = await params;
  return <EditUser id={id} />;
};

export default Page;
