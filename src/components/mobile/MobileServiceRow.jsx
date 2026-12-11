import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function MobileServiceRow({ service }) {
  return (
    <Link
      to={`/services/${service.slug}?category=${service.category}`}
      aria-label={`${service.title} — view details`}
      className="group flex min-h-[104px] items-center gap-3.5 border-b border-line py-3.5"
    >
      <span className="block h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[14px] border border-line bg-beige">
        <img
          src={service.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          style={{ objectPosition: service.imagePosition || 'center' }}
          className="h-full w-full object-cover"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[20px] font-semibold leading-[1.2] text-espresso">{service.title}</span>
        <span className="mt-1 block text-[13.5px] leading-snug text-muted">{service.tagline}</span>
      </span>
      <ChevronRight className="h-5 w-5 shrink-0 text-espresso/60" strokeWidth={1.5} aria-hidden="true" />
    </Link>
  );
}
