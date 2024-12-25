import Button from '@/app/_components/button';
import Image from 'next/image';

const Unauthorized = () => {
  return (
    <div className="h-[100vh] content-center text-center bg-gray-200">
      <div>
        <Image
          src="/unauthorized.webp"
          alt="Unauthorized"
          width={400}
          height={394}
          className="m-auto"
        />
        <h2 className="m-2 text-lg font-semibold">Unauthorized Access</h2>
        <p>
          Access denied, if you believe this is an error, contact the system
          administrator
        </p>
      </div>
      <div className="relative">
        <Button btnType="link" url="/">
          Return Home
        </Button>
      </div>
    </div>
  );
};

export default Unauthorized;
