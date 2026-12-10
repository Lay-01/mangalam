import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Brush,
  ChevronRight,
  Flower2,
  GraduationCap,
  Heart,
  Sparkles,
} from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import ServiceCard from '../components/shared/ServiceCard.jsx';
import CourseCard from '../components/shared/CourseCard.jsx';
import ConversionCTA from '../components/shared/ConversionCTA.jsx';
import Reveal from '../components/shared/Reveal.jsx';
import { useBooking } from '../components/layout/BookingContext.jsx';
import MobileHomePage from './mobile/MobileHomePage.jsx';
import { images } from '../data/images.js';
import { getServiceBySlug } from '../data/services.js';
import { courses } from '../data/courses.js';
import { testimonials } from '../data/testimonials.js';

const highlights = [
  { icon: Flower2, label: 'Bridal Makeup' },
  { icon: GraduationCap, label: 'Academy Courses' },
  { icon: Sparkles, label: 'Expert Guidance' },
  { icon: Heart, label: 'Personal Care' },
];

const previewServiceSlugs = ['bridal-makeup', 'engagement-makeup', 'reception-makeup'];

const portfolioImages = [
  { src: images.bridalProfile, alt: 'Bridal profile with gold maang tikka, jhumka earrings and embroidered veil' },
  { src: images.southIndianBride, alt: 'Bride in a silk saree with temple jewellery holding a decorative mirror' },
  { src: images.archLehenga, alt: 'Bride in a red embroidered lehenga before a decorative jaali arch' },
  { src: images.eyeDetail, alt: 'Close-up of bridal eye makeup and henna-decorated hand' },
  { src: images.sunburstMirror, alt: 'Bride adjusting her nath in front of a sunburst mirror' },
];

export default function HomePage() {
  const { openBooking } = useBooking();
  const previewServices = previewServiceSlugs.map(getServiceBySlug).filter(Boolean);

  return (
    <>
      <Seo
        title="Mangalam — Makeup Academy & Bridal Studio"
        description="Professional bridal makeup services and industry-focused makeup courses in India, crafted to bring out your best."
      />

      {/* ---------- Mobile-only (<768px) Two-Journey homepage ---------- */}
      <MobileHomePage />

      {/* ---------- Existing tablet/desktop homepage (unchanged ≥768px) ---------- */}
      <div className="hidden md:contents">

      {/* ---------- Hero (reference composition) ---------- */}
      <section className="relative overflow-hidden" aria-label="Introduction">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-16 h-[340px] w-[340px] rounded-full bg-beige/80 min-[400px]:h-[400px] min-[400px]:w-[400px] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-10 hidden h-[560px] w-[560px] rounded-full bg-beige/70 lg:block"
        />
        <div className="shell relative">
          <div className="grid items-center pb-10 pt-10 min-[400px]:pt-12 sm:pb-12 lg:grid-cols-2 lg:gap-8 lg:pb-16 lg:pt-20">
            <div className="relative z-10 max-w-xl">
              <Reveal>
                <p className="eyebrow">Makeup Academy &amp; Bridal Studio</p>
                <h1 className="mt-4 font-display text-[34px] font-semibold leading-[1.12] text-espresso min-[400px]:text-[40px] sm:mt-5 sm:text-[48px] lg:text-[64px] xl:text-[72px]">
                  Makeup Expertise for Every Occasion
                </h1>
                <p className="mt-4 max-w-[300px] text-[15px] leading-[1.65] text-body sm:mt-5 sm:max-w-md sm:text-[17px] md:text-[18px]">
                  Professional makeup services and industry-focused courses, crafted to bring out your best.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                  <Button variant="primary" onClick={() => openBooking()}>
                    Book a Service
                    <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                  <Button variant="secondary" to="/courses">
                    <GraduationCap className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    Explore Courses
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={0.18} className="hidden lg:block">
                <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3" aria-label="Studio highlights">
                  {highlights.map(({ icon: Icon, label }, index) => (
                    <li
                      key={label}
                      className={`flex items-center gap-2 text-[14px] font-medium text-espresso ${
                        index > 0 ? 'border-l border-line pl-6' : ''
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px] text-[#9A7B4F]" strokeWidth={1.75} aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal
              delay={0.12}
              className="relative z-0 ml-auto -mr-5 -mt-[150px] w-[76%] max-w-[300px] min-[400px]:-mt-[165px] min-[400px]:max-w-[330px] sm:-mt-[175px] sm:max-w-[370px] md:-mt-[185px] md:max-w-[400px] lg:mr-0 lg:mt-0 lg:w-full lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-6 top-8 bottom-0 rounded-b-[32px] rounded-t-full bg-beige"
              />
              <img
                src={images.heroBride}
                alt="Indian bride in a red lehenga with gold jewellery and mehndi, smiling with eyes closed"
                className="relative aspect-[4/5] w-full rounded-b-[24px] rounded-t-full border border-line/70 object-cover"
                style={{ objectPosition: 'center 22%' }}
                fetchPriority="high"
              />
            </Reveal>

            <Reveal delay={0.15} className="mt-8 lg:hidden">
              <ul className="grid grid-cols-4" aria-label="Studio highlights">
                {highlights.map(({ icon: Icon, label }, index) => (
                  <li
                    key={label}
                    className={`flex flex-col items-center gap-2 px-1 text-center ${
                      index > 0 ? 'border-l border-line' : ''
                    }`}
                  >
                    <Icon className="h-6 w-6 text-[#9A7B4F]" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-[11px] font-medium leading-tight text-espresso/80">{label}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Dual intent cards — book vs. learn (tablet/desktop only; mobile hero already offers both) */}
          <div className="hidden gap-5 pb-14 md:grid md:grid-cols-2 lg:pb-20">
            <Reveal>
              <button
                type="button"
                onClick={() => openBooking()}
                className="group flex min-h-[88px] w-full items-center justify-between gap-3 rounded-2xl border border-line bg-cream p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft min-[400px]:gap-4 min-[400px]:p-5 sm:min-h-[96px] sm:p-6"
              >
                <span className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso sm:h-14 sm:w-14">
                    <Brush className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[19px] font-semibold leading-snug text-espresso min-[400px]:text-[22px] sm:text-[24px]">
                      Book a Makeup Service
                    </span>
                    <span className="mt-0.5 block text-[14px] text-body">Bridal, Wedding Functions &amp; More</span>
                  </span>
                </span>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-espresso transition-colors group-hover:border-gold group-hover:bg-gold">
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </button>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                to="/courses"
                className="group flex min-h-[88px] w-full items-center justify-between gap-3 rounded-2xl border border-line bg-cream p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft min-[400px]:gap-4 min-[400px]:p-5 sm:min-h-[96px] sm:p-6"
              >
                <span className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso sm:h-14 sm:w-14">
                    <GraduationCap className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[19px] font-semibold leading-snug text-espresso min-[400px]:text-[22px] sm:text-[24px]">
                      Join a Makeup Course
                    </span>
                    <span className="mt-0.5 block text-[14px] text-body">Learn from industry experts &amp; build your career</span>
                  </span>
                </span>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-espresso transition-colors group-hover:border-gold group-hover:bg-gold">
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Courses (academy intro merged in) ---------- */}
      <section className="section-pad bg-beige/60" aria-labelledby="featured-courses-heading">
        <div className="shell grid items-center gap-10 pb-12 lg:grid-cols-2 lg:gap-16 lg:pb-16">
          <Reveal>
            <div className="overflow-hidden rounded-[24px] border border-line">
              <img
                src={images.bridalProfile}
                alt="Detailed bridal makeup with gold jewellery and an embroidered veil"
                loading="lazy"
                decoding="async"
                className="aspect-[5/4] w-full object-cover lg:aspect-[4/5]"
                style={{ objectPosition: 'center 25%' }}
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our Academy"
              title="Learn, Create, Build a Career"
              description="Discover industry-focused makeup courses designed to develop your creativity, technical skills and confidence through hands-on learning."
            />
          </div>
        </div>
        <div className="shell">
          <div className="flex items-end justify-between gap-4 sm:gap-6">
            <SectionHeading
              eyebrow="Mangalam Academy"
              title="Turn Your Passion Into a Profession"
              description="Practical, guided training across makeup artistry, bridal specialisation and hairstyling."
            />
            <Reveal delay={0.1} className="shrink-0">
              <Link
                to="/courses"
                aria-label="View all courses"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-gold-soft text-espresso shadow-sm transition-colors hover:bg-gold"
              >
                <ArrowRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {courses.map((course, index) => (
              <Reveal key={course.slug} delay={index * 0.08}>
                <CourseCard course={course} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Wedding makeup previews ---------- */}
      <section className="section-pad" aria-labelledby="wedding-services-heading">
        <div className="shell">
          <div className="flex items-end justify-between gap-4 sm:gap-6">
            <SectionHeading
              eyebrow="Our Featured Services"
              title="Wedding Makeup Services"
              description="From the engagement to the reception, each function deserves its own look."
            />
            <Reveal delay={0.1} className="shrink-0">
              <Link
                to="/services?category=wedding"
                aria-label="View all wedding makeup services"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-gold-soft text-espresso shadow-sm transition-colors hover:bg-gold"
              >
                <ArrowRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {previewServices.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Portfolio preview ---------- */}
      <section className="section-pad" aria-labelledby="portfolio-heading">
        <div className="shell">
          <SectionHeading eyebrow="Our Portfolio" title="Beauty in Every Detail" align="center" className="mx-auto" />
          <Reveal delay={0.1}>
            <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
              <div className="col-span-2 row-span-2 overflow-hidden rounded-[20px] border border-line">
                <img
                  src={portfolioImages[0].src}
                  alt={portfolioImages[0].alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-[280px] w-full object-cover lg:min-h-full"
                />
              </div>
              {portfolioImages.slice(1, 3).map((image) => (
                <div key={image.src} className="overflow-hidden rounded-[20px] border border-line lg:hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
              ))}
              {portfolioImages.slice(1).map((image) => (
                <div key={image.src} className="hidden overflow-hidden rounded-[20px] border border-line lg:block">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover lg:aspect-auto lg:min-h-[190px]"
                  />
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12} className="mt-10 flex justify-center">
            <Button variant="secondary" to="/gallery">
              Explore Gallery
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ---------- Testimonials (only when real content exists) ---------- */}
      {testimonials.length > 0 ? (
        <section className="section-pad bg-beige/60" aria-labelledby="testimonials-heading">
          <div className="shell">
            <SectionHeading eyebrow="Testimonials" title="Stories from Our Community" align="center" className="mx-auto" />
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {testimonials.slice(0, 3).map((testimonial) => (
                <figure key={testimonial.name} className="rounded-[20px] border border-line bg-cream p-7">
                  <blockquote className="text-[16px] leading-relaxed text-body">“{testimonial.quote}”</blockquote>
                  <figcaption className="mt-5">
                    <p className="font-display text-[18px] font-semibold text-espresso">{testimonial.name}</p>
                    {testimonial.role ? <p className="text-[13px] text-muted">{testimonial.role}</p> : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ConversionCTA
        onPrimary={() => openBooking()}
        className="hidden md:block"
      />
      </div>
    </>
  );
}
