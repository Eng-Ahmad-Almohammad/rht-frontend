import '@/app/styles/globals.css';
import { SessionProvider } from 'next-auth/react';

const PagesRootLayout = ({ children }) => {
  return (
    <SessionProvider>
      <div>{children}</div>
    </SessionProvider>
  );
};

export default PagesRootLayout;
