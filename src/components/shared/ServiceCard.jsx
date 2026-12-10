import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.slug}?category=${service.category}`}
      className="group block focus-visible:rounded-[20px]"
      aria-label={`${service.title} — view details`}
    >
      <div className="overflow-hidden rounded-[20px] border border-line bg-beige">
        <div className="aspect-[16/10] overflow-hidden min-[480px]:aspect-[3/4]">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: service.imagePosition || 'center' }}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-[22px] font-semibold leading-snug text-espresso">{service.title}</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-body">{service.tagline}</p>
        </div>
        <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-cream text-espresso transition-all duration-200 group-hover:border-gold group-hover:bg-gold">
          <ArrowUpRight className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
