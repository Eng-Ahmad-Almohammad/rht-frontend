'use server';

import UpdateObjectedStudent from '@/app/_components/objected-students/EditObjectedStudent';

const Page = async ({ params }) => {
  const { id } = await params;
  return <UpdateObjectedStudent id={id} />;
};

export default Page;
