import {
  ArrowRight,
  BookOpenCheck,
  Brush,
  Camera,
  Compass,
  MessagesSquare,
  PackageCheck,
  Sparkles,
} from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import CourseCard from '../components/shared/CourseCard.jsx';
import EnquiryForm from '../components/shared/EnquiryForm.jsx';
import WhatsAppButton from '../components/shared/WhatsAppButton.jsx';
import Reveal from '../components/shared/Reveal.jsx';
import MobileStickyAction from '../components/mobile/MobileStickyAction.jsx';
import MobileCourseRow from '../components/mobile/MobileCourseRow.jsx';
import { courses } from '../data/courses.js';
import { courseFaqs } from '../data/faqs.js';
import { images } from '../data/images.js';

const learningAreas = [
  {
    icon: Brush,
    title: 'Hands-on Practical Training',
    text: 'Learn by doing — guided practical application in every course, not just theory.',
  },
  {
    icon: PackageCheck,
    title: 'Professional Product Knowledge',
    text: 'Understand products, tools and kits the way a working artist needs to.',
  },
  {
    icon: Sparkles,
    title: 'Bridal and Event Techniques',
    text: 'From haldi mornings to reception glamour, master looks for every function.',
  },
  {
    icon: Camera,
    title: 'Portfolio Development',
    text: 'Build a body of work that shows your skill and your personal style.',
  },
  {
    icon: MessagesSquare,
    title: 'Client Communication',
    text: 'Consultations, trials and the soft skills of booking and serving clients.',
  },
  {
    icon: Compass,
    title: 'Freelancing and Career Guidance',
    text: 'Practical direction on pricing conversations, bookings and your first clients.',
  },
];

const admissionSteps = [
  { title: 'Choose Your Course', text: 'Pick the programme that matches your goals — artistry, bridal, or hairstyling.' },
  { title: 'Speak With the Academy', text: 'Submit the enquiry form and discuss schedule, kit and admission details.' },
  { title: 'Confirm Your Admission', text: 'Complete your admission with the academy and begin your journey.' },
];

export default function CoursesPage() {
  return (
    <>
      <Seo
        title="Makeup Courses & Academy — Mangalam"
        description="Professional Makeup Artist Course, Bridal Makeup Specialization and Advanced Hairstyling Course at Mangalam Academy. Enquire for admission."
      />

      {/* ---------- Mobile top (<768px): academy heading, wide image, course rows ---------- */}
      <section className="px-5 pt-8 md:hidden" aria-labelledby="courses-mobile-heading">
        <h1 id="courses-mobile-heading" className="font-display text-[34px] font-semibold leading-[1.12] text-espresso">
          Makeup Academy
        </h1>
        <p className="mt-3 max-w-[320px] text-[15px] leading-relaxed text-body">
          Comprehensive, hands-on makeup training to build a successful career in bridal and professional beauty.
        </p>
        <div className="mt-6 overflow-hidden rounded-[20px] border border-line">
          <img
            src={images.eyeDetail}
            alt="Close-up of detailed eye makeup with shimmer eyeshadow and lashes"
            fetchPriority="high"
            decoding="async"
            style={{ objectPosition: 'center 28%' }}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
        <div className="mt-2 border-t border-line">
          {courses.map((course) => (
            <MobileCourseRow key={course.slug} course={course} />
          ))}
        </div>
      </section>

      {/* ---------- Desktop hero (unchanged ≥768px) ---------- */}
      <section className="relative hidden overflow-hidden pt-14 md:block md:pt-20" aria-labelledby="courses-hero-heading">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">Mangalam Academy</p>
              <h1
                id="courses-hero-heading"
                className="mt-4 font-display text-[clamp(2rem,1.6rem+2.6vw,3.5rem)] font-semibold leading-[1.1] text-espresso"
              >
                Build a Career in Professional Makeup
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-body md:text-[18px]">
                Develop your artistry through practical learning, professional guidance and real-world makeup
                techniques.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#admission-enquiry" variant="primary" className="w-full sm:w-auto">
                  Enquire for Admission
                  <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </Button>
                <Button href="#courses-list" variant="secondary" className="w-full sm:w-auto">
                  <BookOpenCheck className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  Explore Programs
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative">
            <div aria-hidden="true" className="absolute inset-x-8 top-6 bottom-0 rounded-b-[28px] rounded-t-full bg-beige" />
            <img
              src={images.eyeDetail}
              alt="Close-up of detailed eye makeup with shimmer eyeshadow and lashes"
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-b-[20px] rounded-t-full border border-line/70 object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              style={{ objectPosition: 'center 28%' }}
            />
          </Reveal>
        </div>
      </section>

      {/* Available courses — desktop grid only (mobile uses text rows above) */}
      <section id="courses-list" className="section-pad hidden scroll-mt-24 md:block" aria-labelledby="available-courses-heading">
        <div className="shell">
          <SectionHeading
            eyebrow="Our Courses"
            title="Choose Your Path"
            description="Three focused programmes — fundamentals, bridal specialisation, and advanced hairstyling."
          />
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {courses.map((course, index) => (
              <Reveal key={course.slug} delay={index * 0.08}>
                <CourseCard course={course} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Learning experience (shared, responsive) */}
      <section className="section-pad bg-beige/60" aria-labelledby="learning-experience-heading">
        <div className="shell">
          <SectionHeading
            eyebrow="The Mangalam Way"
            title="More Than Just Makeup Training"
            description="Skills, confidence and a professional foundation — everything a working makeup artist needs."
          />
          <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 md:mt-12 md:gap-y-10 lg:grid-cols-3">
            {learningAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.title} delay={(index % 3) * 0.07}>
                  <div className="border-t border-espresso/15 pt-5 md:pt-6">
                    <Icon className="h-6 w-6 text-[#9A7B4F] md:h-7 md:w-7" strokeWidth={1.75} aria-hidden="true" />
                    <h3 className="mt-3 font-display text-[19px] font-semibold text-espresso md:mt-4 md:text-[21px]">{area.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-body">{area.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academy experience (shared; stacked copy on mobile) */}
      <section className="section-pad" aria-labelledby="academy-experience-heading">
        <div className="shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[20px] border border-line md:rounded-[28px]">
              <img
                src={images.archLehenga}
                alt="Bride in a red embroidered lehenga standing before a decorative floral arch"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover sm:aspect-[16/8]"
                style={{ objectPosition: 'center 25%' }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-cream/95 p-5 backdrop-blur sm:inset-x-8 sm:bottom-8 sm:rounded-2xl sm:p-8 sm:shadow-soft">
                <p className="eyebrow">Inside the Academy</p>
                <h2 className="mt-3 font-display text-[24px] font-semibold leading-snug text-espresso sm:text-[30px]" id="academy-experience-heading">
                  Learn in a Real Studio Environment
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-body">
                  Training at Mangalam is practical and personal — demonstrations, guided practice and honest feedback,
                  so you leave with real technique and the confidence to work on real clients.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Admission process (shared, responsive) */}
      <section className="section-pad bg-beige/60" aria-labelledby="admission-process-heading">
        <div className="shell">
          <SectionHeading eyebrow="Admissions" title="Begin in Three Steps" align="center" className="mx-auto" />
          <div className="mx-auto mt-8 grid max-w-5xl gap-8 sm:grid-cols-3 sm:gap-8 md:mt-12 md:gap-10">
            {admissionSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08} className="flex flex-col items-center text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold font-display text-[20px] font-semibold text-espresso md:h-16 md:w-16 md:text-[22px]">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-display text-[19px] font-semibold text-espresso md:mt-5 md:text-[21px]">{step.title}</h3>
                <p className="mt-2 max-w-[280px] text-[15px] leading-relaxed text-body">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry form — single render for all breakpoints (one id) */}
      <section id="admission-enquiry" className="section-pad scroll-mt-20 pb-24" aria-labelledby="admission-enquiry-heading">
        <div className="shell">
          <Reveal>
            <div className="grid gap-8 rounded-[24px] border border-line bg-cream p-5 shadow-soft sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
              <div className="lg:col-span-5">
                <p className="eyebrow">Admission Enquiry</p>
                <h2 id="admission-enquiry-heading" className="mt-4 font-display text-[28px] font-semibold leading-tight text-espresso min-[400px]:text-[32px] md:text-[38px]">
                  Request a Callback
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-body">
                  Tell us which course you are interested in and how to reach you. The academy will call you back to
                  discuss schedule, kits and admission.
                </p>
                <div className="mt-8">
                  <WhatsAppButton
                    variant="secondary"
                    label="Enquire on WhatsApp instead"
                    title="Hello Mangalam Academy, I would like to enquire about a course."
                  />
                </div>
              </div>
              <div className="lg:col-span-7">
                <EnquiryForm mode="course" idPrefix="admission" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Course FAQs (shared; mobile accordion variant) */}
      <section className="section-pad bg-beige/60" aria-labelledby="course-faq-heading">
        <div className="shell grid gap-8 md:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Student Questions"
              title="Course FAQs"
              description="Eligibility, kits, certificates and how admission works."
            />
          </div>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="md:hidden">
              <Accordion items={courseFaqs} idPrefix="course-faq-m" variant="mobile" />
            </div>
            <div className="hidden md:block">
              <Accordion items={courseFaqs} idPrefix="course-faq" />
            </div>
          </Reveal>
        </div>
      </section>

      <MobileStickyAction label="Enquire for Admission" href="#admission-enquiry" />
    </>
  );
}
