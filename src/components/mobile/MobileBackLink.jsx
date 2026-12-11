import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function MobileBackLink({ to, children }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-espresso md:hidden"
    >
      <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
      {children}
    </Link>
  );
}
