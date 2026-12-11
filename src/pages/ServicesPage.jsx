import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarCheck2, MessageSquareText, MessagesSquare } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Tabs from '../components/ui/Tabs.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import Button from '../components/ui/Button.jsx';
import ServiceCard from '../components/shared/ServiceCard.jsx';
import WhatsAppButton from '../components/shared/WhatsAppButton.jsx';
import Reveal from '../components/shared/Reveal.jsx';
import MobileStickyAction from '../components/mobile/MobileStickyAction.jsx';
import MobileServiceRow from '../components/mobile/MobileServiceRow.jsx';
import { useBooking } from '../components/layout/BookingContext.jsx';
import { otherServices, weddingServices } from '../data/services.js';
import { serviceFaqs } from '../data/faqs.js';
import { images } from '../data/images.js';

const processSteps = [
  {
    icon: MessageSquareText,
    title: 'Share Your Occasion',
    text: 'Tell us about your function, date and the look you have in mind.',
  },
  {
    icon: MessagesSquare,
    title: 'Discuss Your Look',
    text: 'We talk through your outfit, preferences and availability together.',
  },
  {
    icon: CalendarCheck2,
    title: 'Confirm Your Appointment',
    text: 'Your makeup appointment is confirmed, and your look is planned.',
  },
];

const mobileTabs = [
  { id: 'wedding', label: 'Wedding' },
  { id: 'other', label: 'Other Services' },
];

export default function ServicesPage() {
  const { openBooking } = useBooking();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') === 'other' ? 'other' : 'wedding';

  const switchCategory = (next) => {
    setSearchParams({ category: next }, { replace: true });
  };

  const mobileServices = category === 'wedding' ? weddingServices : otherServices;

  return (
    <>
      <Seo
        title="Professional Makeup Services — Mangalam"
        description="Bridal makeup, engagement, haldi, mehendi, sangeet and reception makeup, plus party, photoshoot, HD, airbrush makeup, hairstyling and saree draping."
      />

      {/* ---------- Mobile-only (<768px) refined layout ---------- */}
      <div className="md:hidden">
        <section className="px-5 pt-8" aria-labelledby="services-mobile-heading">
          <h1 id="services-mobile-heading" className="font-display text-[34px] font-semibold leading-[1.12] text-espresso">
            Makeup Services
          </h1>
          <p className="mt-3 max-w-[320px] text-[15px] leading-relaxed text-body">
            Bridal and occasion makeup, crafted to bring out your natural beauty with timeless elegance.
          </p>

          <div role="tablist" aria-label="Service categories" className="mt-6 flex gap-8 border-b border-line">
            {mobileTabs.map((tab) => {
              const active = tab.id === category;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchCategory(tab.id)}
                  className={`relative inline-flex min-h-[44px] items-center pb-2 text-[15px] font-semibold transition-colors ${
                    active ? 'text-espresso' : 'text-espresso/60 hover:text-espresso'
                  }`}
                >
                  {tab.label}
                  {active ? <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-gold" /> : null}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" aria-label={category === 'wedding' ? 'Wedding Functions' : 'Other Makeup Services'}>
            {mobileServices.map((service) => (
              <MobileServiceRow key={service.slug} service={service} />
            ))}
          </div>
        </section>

        <section className="bg-beige/60 px-5 py-12" aria-labelledby="services-process-m-heading">
          <h2 id="services-process-m-heading" className="font-display text-[26px] font-semibold leading-tight text-espresso">
            Book in Three Simple Steps
          </h2>
          <ol className="mt-7 flex flex-col gap-6">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-espresso">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    <span className="absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-line bg-cream font-display text-[11px] font-semibold text-espresso">
                      {index + 1}
                    </span>
                  </span>
                  <span>
                    <span className="block font-display text-[18px] font-semibold text-espresso">{step.title}</span>
                    <span className="mt-1 block text-[14.5px] leading-relaxed text-body">{step.text}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="px-5 py-12" aria-labelledby="services-faq-m-heading">
          <h2 id="services-faq-m-heading" className="font-display text-[26px] font-semibold leading-tight text-espresso">
            Frequently Asked Questions
          </h2>
          <div className="mt-6">
            <Accordion items={serviceFaqs} idPrefix="service-faq-m" variant="mobile" />
          </div>
          <div className="mt-6">
            <WhatsAppButton variant="secondary" label="Ask on WhatsApp" className="w-full" />
          </div>
        </section>

        <section className="bg-gold px-5 py-12" aria-labelledby="services-cta-m-heading">
          <h2 id="services-cta-m-heading" className="font-display text-[28px] font-semibold leading-tight text-espresso">
            Let&apos;s Create Your Perfect Look
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-espresso/80">
            Tell us about your special day and the look you are dreaming of — we will take it from there.
          </p>
          <div className="mt-6 flex flex-col gap-3 pb-16">
            <Button variant="dark" onClick={() => openBooking({ category })} className="w-full">
              Book a Consultation
            </Button>
          </div>
        </section>

        <MobileStickyAction label="Check Availability" onClick={() => openBooking({ category })} />
      </div>

      {/* ---------- Existing desktop layout (unchanged ≥768px) ---------- */}
      <div className="hidden md:block">
        {/* Intro */}
        <section className="overflow-hidden pt-14 md:pt-20" aria-labelledby="services-page-heading">
          <div className="shell grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">Our Services</p>
              <h1
                id="services-page-heading"
                className="mt-4 font-display text-[clamp(2rem,1.6rem+2.6vw,3.5rem)] font-semibold leading-[1.1] text-espresso"
              >
                Professional Makeup Services
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-body md:text-[18px]">
                From bridal looks to special occasions, we create personalized makeup looks that make you feel
                confident, beautiful and uniquely you.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button variant="primary" onClick={() => openBooking({ category })}>
                  Book a Consultation
                  <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </Button>
                <WhatsAppButton
                  variant="secondary"
                  label="Enquire on WhatsApp"
                  className="w-full sm:w-auto"
                  fields={{ 'Service category': category === 'wedding' ? 'Wedding Functions' : 'Other Makeup Services' }}
                />
              </div>
            </div>
            <div className="relative hidden lg:col-span-5 lg:block" aria-hidden="true">
              <div className="absolute inset-x-8 top-6 bottom-0 rounded-b-[28px] rounded-t-full bg-beige" />
              <img
                src={images.archLehenga}
                alt=""
                loading="lazy"
                decoding="async"
                className="relative aspect-[4/5] w-full rounded-b-[20px] rounded-t-full border border-line/70 object-cover"
                style={{ objectPosition: 'center 20%' }}
              />
            </div>
          </div>
        </section>

        {/* Category tabs */}
        <section className="section-pad" aria-label="Service categories">
          <div className="shell">
            <Reveal>
              <Tabs
                ariaLabel="Service categories"
                activeId={category}
                onChange={switchCategory}
                tabs={[
                  { id: 'wedding', label: 'Wedding Functions' },
                  { id: 'other', label: 'Other Makeup Services' },
                ]}
              />
            </Reveal>

            {category === 'wedding' ? (
              <div role="tabpanel" aria-label="Wedding Functions" className="mt-12">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                  {weddingServices.map((service, index) => (
                    <Reveal key={service.slug} delay={(index % 3) * 0.08}>
                      <ServiceCard service={service} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ) : (
              <div role="tabpanel" aria-label="Other Makeup Services" className="mt-12">
                <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
                  {otherServices.map((service, index) => {
                    const Icon = service.icon;
                    return (
                      <Reveal key={service.slug} delay={(index % 2) * 0.06}>
                        <li>
                          <Link
                            to={`/services/${service.slug}?category=other`}
                            className="group flex min-h-[104px] items-center gap-5 rounded-[20px] border border-line bg-cream p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft sm:p-6"
                          >
                            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso">
                              <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                            </span>
                            <span className="flex-1">
                              <span className="block font-display text-[21px] font-semibold leading-snug text-espresso">
                                {service.title}
                              </span>
                              <span className="mt-1 block text-[14px] leading-relaxed text-body">{service.tagline}</span>
                            </span>
                            <ArrowUpRight
                              className="h-5 w-5 shrink-0 text-espresso transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      </Reveal>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Booking process */}
        <section className="section-pad bg-beige/60" aria-labelledby="booking-process-heading">
          <div className="shell">
            <SectionHeading
              eyebrow="How Booking Works"
              title="Book in Three Simple Steps"
              align="center"
              className="mx-auto"
            />
            <div className="mx-auto mt-12 grid max-w-5xl gap-10 sm:grid-cols-3 sm:gap-8">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.title} delay={index * 0.08} className="flex flex-col items-center text-center">
                    <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold text-espresso">
                      <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                      <span className="absolute -right-1 -top-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-line bg-cream font-display text-[13px] font-semibold text-espresso">
                        {index + 1}
                      </span>
                    </span>
                    <h3 className="mt-5 font-display text-[21px] font-semibold text-espresso">{step.title}</h3>
                    <p className="mt-2 max-w-[280px] text-[15px] leading-relaxed text-body">{step.text}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section-pad" aria-labelledby="services-faq-heading">
          <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Good to Know"
                title="Frequently Asked Questions"
                description="Answers to the questions brides ask us most. Anything else — just ask us directly."
              />
              <Reveal delay={0.1} className="mt-8">
                <WhatsAppButton variant="secondary" label="Ask on WhatsApp" />
              </Reveal>
            </div>
            <Reveal delay={0.08} className="lg:col-span-8">
              <Accordion items={serviceFaqs} idPrefix="service-faq" />
            </Reveal>
          </div>
        </section>

        {/* Consultation CTA */}
        <section className="bg-gold" aria-labelledby="services-cta-heading">
          <div className="shell flex flex-col items-center py-16 text-center md:py-20">
            <Reveal className="flex max-w-2xl flex-col items-center">
              <h2 id="services-cta-heading" className="font-display text-[30px] font-semibold leading-[1.15] text-espresso min-[400px]:text-[34px] md:text-[44px]">
                Let&apos;s Create Your Perfect Look
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-espresso/80">
                Tell us about your special day and the look you are dreaming of — we will take it from there.
              </p>
              <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <Button variant="dark" onClick={() => openBooking({ category })} className="w-full sm:w-auto">
                  Book a Consultation
                </Button>
                <WhatsAppButton
                  variant="outlineLight"
                  label="Enquire on WhatsApp"
                  className="w-full sm:w-auto"
                  fields={{ 'Service category': category === 'wedding' ? 'Wedding Functions' : 'Other Makeup Services' }}
                />
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </>
  );
}
