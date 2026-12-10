import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Logo from '../../components/layout/Logo.jsx';
import MobileNavigation from '../../components/layout/MobileNavigation.jsx';

/*
 * Mobile-only (<768px) homepage header: Mangalam logo left, refined
 * hamburger right. Rendered only on the homepage below md; all other
 * pages keep the existing header.
 * The hamburger reuses the existing MobileNavigation drawer, which
 * links to Home, Services, Courses, About, Gallery and Contact.
 */
export default function MobileHomeHeader() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  if (pathname !== '/') return null;

  return (
    <header className="sticky top-0 z-[80] border-b border-line/60 bg-ivory/90 backdrop-blur md:hidden">
      <div className="flex h-16 items-center justify-between px-5">
        <Logo />
        <MobileNavigation open={menuOpen} onOpenChange={setMenuOpen} />
      </div>
    </header>
  );
}
