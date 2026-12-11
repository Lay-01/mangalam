import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumb from '../components/ui/Breadcrumb.jsx';
import Button from '../components/ui/Button.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import ServiceCard from '../components/shared/ServiceCard.jsx';
import WhatsAppButton from '../components/shared/WhatsAppButton.jsx';
import Reveal from '../components/shared/Reveal.jsx';
import MobileStickyAction from '../components/mobile/MobileStickyAction.jsx';
import MobileServiceRow from '../components/mobile/MobileServiceRow.jsx';
import { useBooking } from '../components/layout/BookingContext.jsx';
import { getServiceBySlug, services } from '../data/services.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function ServiceDetailsPage() {
  const { slug } = useParams();
  const { openBooking } = useBooking();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFoundPage />;

  const related = services.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 3);
  const categoryLabel = service.category === 'wedding' ? 'Wedding Functions' : 'Other Makeup Services';

  return (
    <>
      <Seo
        title={`${service.title} — Mangalam Makeup Academy & Studio`}
        description={service.tagline}
      />

      {/* ---------- Mobile-only (<768px) refined layout ---------- */}
      <div className="md:hidden">
        <div className="px-5 pb-24 pt-4">
          <Link
            to={`/services?category=${service.category}`}
            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-espresso"
          >
            <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            All Services
          </Link>

          <h1 className="mt-2 font-display text-[34px] font-semibold leading-[1.12] text-espresso">{service.title}</h1>
          <p className="eyebrow mt-3">{categoryLabel}</p>

          <div className="mt-5 overflow-hidden rounded-[20px] border border-line bg-beige">
            <img
              src={service.image}
              alt={service.imageAlt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              style={{ objectPosition: service.imagePosition || 'center' }}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <p className="mt-5 text-[15.5px] leading-relaxed text-body">{service.description}</p>

          <h2 className="mt-8 font-display text-[22px] font-semibold text-espresso">What&apos;s Included</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-body">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso">
                  <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          {service.gallery?.length > 1 ? (
            <section className="mt-10" aria-labelledby="service-gallery-m-heading">
              <h2 id="service-gallery-m-heading" className="font-display text-[24px] font-semibold text-espresso">
                Recent Looks
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {service.gallery.map((look, index) => (
                  <div key={`${look.src}-${index}`} className="overflow-hidden rounded-[16px] border border-line">
                    <img src={look.src} alt={look.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {related.length > 0 ? (
            <section className="mt-10" aria-labelledby="related-services-m-heading">
              <h2 id="related-services-m-heading" className="font-display text-[24px] font-semibold text-espresso">
                You May Also Explore
              </h2>
              <div className="mt-2">
                {related.map((relatedService) => (
                  <MobileServiceRow key={relatedService.slug} service={relatedService} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <MobileStickyAction
          label="Check Availability"
          onClick={() => openBooking({ category: service.category, serviceSlug: service.slug })}
        />
      </div>

      {/* ---------- Existing desktop layout (unchanged ≥768px) ---------- */}
      <div className="hidden md:block">
        <div className="shell pb-20 pt-10 md:pt-14">
          <div className="hidden sm:block">
            <Breadcrumb
              items={[
                { label: 'Home', to: '/' },
                { label: 'Services', to: `/services?category=${service.category}` },
                { label: service.title },
              ]}
            />
          </div>
          <Link
            to={`/services?category=${service.category}`}
            className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-espresso sm:hidden"
          >
            <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            All Services
          </Link>

          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="overflow-hidden rounded-[24px] border border-line bg-beige">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  style={{ objectPosition: service.imagePosition || 'center' }}
                  className="aspect-[5/4] w-full object-cover lg:aspect-[4/5]"
                />
              </div>
            </Reveal>

            <div>
              <p className="eyebrow">{categoryLabel}</p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,2rem+2vw,3.4rem)] font-semibold leading-[1.1] text-espresso">
                {service.title}
              </h1>
              <p className="mt-5 text-[17px] leading-relaxed text-body">{service.description}</p>

              <h2 className="mt-9 font-display text-[22px] font-semibold text-espresso">What&apos;s Included</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-body">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso">
                      <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="primary"
                  onClick={() => openBooking({ category: service.category, serviceSlug: service.slug })}
                  className="w-full sm:w-auto"
                >
                  Book This Service
                  <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </Button>
                <WhatsAppButton
                  variant="secondary"
                  label="Enquire on WhatsApp"
                  className="w-full sm:w-auto"
                  fields={{ 'Preferred service': service.title }}
                />
              </div>
              <p className="mt-4 text-[13px] text-muted">
                Share your date and venue in the enquiry — Mangalam will confirm availability and plan your look with you.
              </p>
            </div>
          </div>

          {service.gallery?.length > 1 ? (
            <section className="mt-20" aria-labelledby="service-gallery-heading">
              <SectionHeading eyebrow="Recent Looks" title="The Look, Up Close" />
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {service.gallery.map((look, index) => (
                  <Reveal key={`${look.src}-${index}`} delay={index * 0.07}>
                    <div className="overflow-hidden rounded-[20px] border border-line">
                      <img
                        src={look.src}
                        alt={look.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          ) : null}

          {related.length > 0 ? (
            <section className="mt-20" aria-labelledby="related-services-heading">
              <SectionHeading eyebrow="Keep Exploring" title="You May Also Explore" />
              <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {related.map((relatedService, index) => (
                  <Reveal key={relatedService.slug} delay={index * 0.08}>
                    <ServiceCard service={relatedService} />
                  </Reveal>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </>
  );
}
