'use server';

import EditBadChoiceData from '@/app/_components/bad-choice/EditBadChoiceData';

const Page = async ({ params }) => {
  const { id } = await params;
  return <EditBadChoiceData id={id} />;
};

export default Page;
