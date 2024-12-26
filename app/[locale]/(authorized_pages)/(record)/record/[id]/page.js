'use server';

import ViewRecord from '@/app/_components/view-record/ViewRecord';

const Page = async ({ params }) => {
  const { id } = await params;
  return <ViewRecord id={id} />;
};

export default Page;
