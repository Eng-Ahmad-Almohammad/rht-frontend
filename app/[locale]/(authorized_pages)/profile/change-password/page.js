'use server';
import ChangePassword from '@/app/_components/users/ChangePassword';

const page = async ({ params }) => {
  const { id } = await params;
  return <ChangePassword id={id} />;
};

export default page;
