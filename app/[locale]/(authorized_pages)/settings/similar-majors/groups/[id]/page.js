'use server';

import SimilarMajors from '@/app/_components/similar-majors/similarMajors';

const Page = async ({ params }) => {
  const { id } = await params;

  return <SimilarMajors id={id} />;
};

export default Page;
