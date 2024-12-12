import { auth } from '@/auth';
import LandingPage from '@/app/_components/landing-page/landing-page';

const Page = async () => {
  const session = await auth();

  return (
    <>
      <LandingPage user={session.user} />
    </>
  );
};

export default Page;
