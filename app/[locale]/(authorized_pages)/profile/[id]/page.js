'use server';
import UserProfile from '@/app/_components/users/UserProfile';

const page = async ({ params }) => {
  const { id } = await params;

  return <UserProfile id={id} />;
};

export default page;
