'use server';

import AdminChangePassword from '@/app/_components/user/AdminChangePassword';

const Page = async ({ params }) => {
  const { id } = await params;
  return <AdminChangePassword id={id} />;
};

export default Page;
