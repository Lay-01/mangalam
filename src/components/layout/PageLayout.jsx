import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import MobileHeader from '../mobile/MobileHeader.jsx';
import { BookingProvider } from './BookingContext.jsx';

export default function PageLayout() {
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
        <MobileHeader />
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </BookingProvider>
  );
}
