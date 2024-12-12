import Header from '@/app/_components/Header';
import { auth } from '@/auth';
import LandingPage from '@/app/_components/landing-page/landing-page';

const Page = async () => {
  const session = await auth();

  return (
    <>
      <Header />
      <LandingPage user={session.user} />
    </>
  );
};

export default Page;
