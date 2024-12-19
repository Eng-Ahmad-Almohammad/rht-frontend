'use server';

import EditWrongChoice from '@/app/_components/wrong-choices/EditWrongChoice';

const Page = async ({ params }) => {
  const { id } = await params;
  return <EditWrongChoice id={id} />;
};

export default Page;
