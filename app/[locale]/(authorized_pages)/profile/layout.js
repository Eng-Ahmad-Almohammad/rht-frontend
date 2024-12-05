import Header from '@/app/_components/Header';
import '@/app/styles/globals.css';

const PagesRootLayout = ({ children }) => {
  return (
    <div>
      <Header />
      {children}
    </div>
  );
};

export default PagesRootLayout;
