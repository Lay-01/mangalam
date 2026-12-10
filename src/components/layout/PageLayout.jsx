import { Outlet } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import BottomNav from './BottomNav.jsx';
import Footer from './Footer.jsx';
import MobileHomeHeader from '../../pages/mobile/MobileHomeHeader.jsx';
import { BookingProvider } from './BookingContext.jsx';

export default function PageLayout() {
  const location = useLocation();
  const isMobileHome = location.pathname === '/';

  return (
    <BookingProvider>
      <div className="flex min-h-screen flex-col overflow-x-clip bg-ivory">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-[14px] focus:font-semibold focus:text-espresso"
        >
          Skip to content
        </a>
        <Navbar />
        <MobileHomeHeader />
        <main id="main-content" className={`flex-1 ${isMobileHome ? 'pb-0' : 'pb-[62px] lg:pb-0'}`}>
          <Outlet />
        </main>
        <Footer className={isMobileHome ? 'max-md:hidden' : ''} />
        {!isMobileHome && <BottomNav />}
      </div>
    </BookingProvider>
  );
}
