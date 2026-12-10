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

      {/* Hero */}
      <section className="relative overflow-hidden pt-14 md:pt-20" aria-labelledby="courses-hero-heading">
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

      {/* Available courses */}
      <section id="courses-list" className="section-pad scroll-mt-24" aria-labelledby="available-courses-heading">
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

      {/* Learning experience */}
      <section className="section-pad bg-beige/60" aria-labelledby="learning-experience-heading">
        <div className="shell">
          <SectionHeading
            eyebrow="The Mangalam Way"
            title="More Than Just Makeup Training"
            description="Skills, confidence and a professional foundation — everything a working makeup artist needs."
          />
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {learningAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.title} delay={(index % 3) * 0.07}>
                  <div className="border-t border-espresso/15 pt-6">
                    <Icon className="h-7 w-7 text-[#9A7B4F]" strokeWidth={1.75} aria-hidden="true" />
                    <h3 className="mt-4 font-display text-[21px] font-semibold text-espresso">{area.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-body">{area.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academy experience */}
      <section className="section-pad" aria-labelledby="academy-experience-heading">
        <div className="shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-line">
              <img
                src={images.archLehenga}
                alt="Bride in a red embroidered lehenga standing before a decorative floral arch"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover sm:aspect-[16/8]"
                style={{ objectPosition: 'center 25%' }}
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-cream/95 p-6 shadow-soft backdrop-blur sm:inset-x-8 sm:bottom-8 sm:max-w-xl sm:p-8">
                <p className="eyebrow">Inside the Academy</p>
                <h2 id="academy-experience-heading" className="mt-3 font-display text-[26px] font-semibold leading-snug text-espresso sm:text-[30px]">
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

      {/* Admission process */}
      <section className="section-pad bg-beige/60" aria-labelledby="admission-process-heading">
        <div className="shell">
          <SectionHeading eyebrow="Admissions" title="Begin in Three Steps" align="center" className="mx-auto" />
          <div className="mx-auto mt-12 grid max-w-5xl gap-10 sm:grid-cols-3 sm:gap-8">
            {admissionSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08} className="flex flex-col items-center text-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold font-display text-[22px] font-semibold text-espresso">
                  {index + 1}
                </span>
                <h3 className="mt-5 font-display text-[21px] font-semibold text-espresso">{step.title}</h3>
                <p className="mt-2 max-w-[280px] text-[15px] leading-relaxed text-body">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="admission-enquiry" className="section-pad scroll-mt-24" aria-labelledby="admission-enquiry-heading">
        <div className="shell">
          <Reveal>
            <div className="grid gap-10 rounded-[28px] border border-line bg-cream p-6 shadow-soft sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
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

      {/* Course FAQs */}
      <section className="section-pad bg-beige/60" aria-labelledby="course-faq-heading">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Student Questions"
              title="Course FAQs"
              description="Eligibility, kits, certificates and how admission works."
            />
          </div>
          <Reveal delay={0.08} className="lg:col-span-8">
            <Accordion items={courseFaqs} idPrefix="course-faq" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
