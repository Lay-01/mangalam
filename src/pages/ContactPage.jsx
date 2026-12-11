import { Link } from 'react-router-dom';
import { Brush, ChevronRight, Clock, GraduationCap, Instagram, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import EnquiryForm from '../components/shared/EnquiryForm.jsx';
import WhatsAppButton from '../components/shared/WhatsAppButton.jsx';
import Reveal from '../components/shared/Reveal.jsx';
import { useBooking } from '../components/layout/BookingContext.jsx';
import { business } from '../data/business.js';
import { buildWhatsAppLink } from '../utils/whatsapp.js';

export default function ContactPage() {
  const { openBooking } = useBooking();
  const whatsappLink = buildWhatsAppLink('Hello Mangalam, I would like to enquire.');
  const directionsLink = business.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`
    : null;

  const detailRows = [];
  if (business.phoneDisplay) {
    detailRows.push({
      icon: Phone,
      label: 'Call Mangalam',
      value: business.phoneDisplay,
      href: business.phoneHref || `tel:${business.phoneDisplay.replace(/\s+/g, '')}`,
    });
  }
  if (business.email) {
    detailRows.push({ icon: Mail, label: 'Email', value: business.email, href: `mailto:${business.email}` });
  }
  if (business.address) {
    detailRows.push({ icon: MapPin, label: 'Studio Address', value: business.address });
  }
  if (business.hours) {
    detailRows.push({ icon: Clock, label: 'Studio Hours', value: business.hours });
  }
  if (business.instagram) {
    detailRows.push({ icon: Instagram, label: 'Instagram', value: 'Follow Mangalam', href: business.instagram });
  }

  return (
    <>
      <Seo
        title="Contact Mangalam — Makeup Academy & Studio"
        description="Contact Mangalam for bridal makeup bookings and makeup course admissions. Send an enquiry or reach us on WhatsApp."
      />

      <section className="pt-8 md:pt-20" aria-labelledby="contact-heading">
        <div className="shell max-w-3xl">
          <p className="eyebrow">Get in Touch</p>
          <h1
            id="contact-heading"
            className="mt-4 font-display text-[clamp(2rem,1.6rem+2.6vw,3.5rem)] font-semibold leading-[1.1] text-espresso"
          >
            We Would Love to Hear From You
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-body md:text-[18px]">
            Planning your wedding look, or your career as a makeup artist? Tell us what you have in mind and Mangalam
            will take it from there.
          </p>
        </div>
      </section>

      <section className="pb-16 md:pb-24" aria-label="Contact Mangalam">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Mobile-first: enquiry form first, full width */}
          <Reveal className="lg:col-span-12 lg:col-start-1">
            <div className="rounded-[24px] border border-line bg-cream p-6 shadow-soft md:p-10 lg:p-12">
              <h2 className="font-display text-[28px] font-semibold text-espresso mb-6">Send an Enquiry</h2>
              <p className="text-[15px] leading-relaxed text-body mb-8">
                Share your details and message — your enquiry will be prepared for WhatsApp, or simply continue the
                conversation with Mangalam there.
              </p>
              <EnquiryForm mode="contact" idPrefix="contact" />
            </div>
          </Reveal>

          {/* Desktop-only: journey cards + studio details + WhatsApp */}
          <div className="hidden lg:block lg:col-span-7 lg:col-start-1 order-first lg:order-last">
            <Reveal>
              <button
                type="button"
                onClick={() => openBooking()}
                className="group flex w-full items-center justify-between gap-4 rounded-[20px] border border-line bg-cream p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="flex items-center gap-4">
                  <span className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso">
                    <Brush className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[21px] font-semibold text-espresso">Book a Makeup Service</span>
                    <span className="mt-0.5 block text-[14px] text-body">Bridal, engagement, haldi, mehendi, sangeet &amp; more</span>
                  </span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-espresso transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </Reveal>

            <Reveal delay={0.06}>
              <Link
                to="/courses"
                className="group flex w-full items-center justify-between gap-4 rounded-[20px] border border-line bg-cream p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="flex items-center gap-4">
                  <span className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso">
                    <GraduationCap className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[21px] font-semibold text-espresso">Join the Academy</span>
                    <span className="mt-0.5 block text-[14px] text-body">Professional courses in makeup, bridal &amp; hairstyling</span>
                  </span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-espresso transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </Reveal>

            {detailRows.length > 0 ? (
              <Reveal delay={0.1}>
                <div className="mt-8 rounded-[20px] border border-line bg-cream p-6">
                  <h2 className="font-display text-[21px] font-semibold text-espresso">Studio Details</h2>
                  <ul className="mt-5 flex flex-col gap-5">
                    {detailRows.map((row) => {
                      const Icon = row.icon;
                      const content = (
                        <>
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso">
                            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">{row.label}</span>
                            <span className="mt-0.5 block text-[15px] font-medium text-espresso">{row.value}</span>
                          </span>
                        </>
                      );
                      return (
                        <li key={row.label}>
                          {row.href ? (
                            <a
                              href={row.href}
                              target={row.href.startsWith('http') ? '_blank' : undefined}
                              rel={row.href.startsWith('http') ? 'noreferrer' : undefined}
                              className="flex min-h-[44px] items-center gap-4 rounded-xl transition-colors hover:bg-beige/60"
                            >
                              {content}
                            </a>
                          ) : (
                            <span className="flex items-center gap-4">{content}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {directionsLink ? (
                    <div className="mt-6">
                      <Button href={directionsLink} variant="secondary" className="w-full sm:w-auto">
                        <Navigation className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                        Get Directions
                      </Button>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ) : null}

            {whatsappLink ? (
              <Reveal delay={0.12}>
                <WhatsAppButton variant="primary" label="Chat on WhatsApp" className="w-full" />
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
