import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumb from '../components/ui/Breadcrumb.jsx';
import Button from '../components/ui/Button.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import CourseCard from '../components/shared/CourseCard.jsx';
import EnquiryForm from '../components/shared/EnquiryForm.jsx';
import Reveal from '../components/shared/Reveal.jsx';
import MobileStickyAction from '../components/mobile/MobileStickyAction.jsx';
import MobileCourseRow from '../components/mobile/MobileCourseRow.jsx';
import { courses, getCourseBySlug } from '../data/courses.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function CourseDetailsPage() {
  const { slug } = useParams();
  const course = getCourseBySlug(slug);
  const [nearForm, setNearForm] = useState(false);

  useEffect(() => {
    const target = document.getElementById('course-enquiry');
    if (!target || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        setNearForm(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [slug]);

  if (!course) return <NotFoundPage />;

  const related = courses.filter((c) => c.slug !== course.slug);
  const metaItems = [
    { label: 'Duration', value: course.duration },
    { label: 'Format', value: course.format },
    { label: 'Eligibility', value: course.eligibility },
    { label: 'Fees', value: course.fees },
  ].filter((item) => item.value);

  const curriculumItems = course.curriculum.map((module) => ({
    title: module.title,
    content: (
      <ul className="flex flex-col gap-2.5">
        {module.topics.map((topic) => (
          <li key={topic} className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-hover" aria-hidden="true" />
            <span>{topic}</span>
          </li>
        ))}
      </ul>
    ),
  }));

  return (
    <>
      <Seo
        title={`${course.title} — Mangalam Academy`}
        description={course.shortDescription}
      />

      {/* ---------- Mobile top (<768px): back, title, image, summary, curriculum ---------- */}
      <div className="px-5 pb-24 pt-4 md:hidden">
        <Link to="/courses" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-espresso">
          <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
          All Courses
        </Link>

        <h1 className="mt-2 font-display text-[32px] font-semibold leading-[1.15] text-espresso">{course.title}</h1>
        <p className="eyebrow mt-3">Makeup Academy</p>

        <div className="mt-5 overflow-hidden rounded-[20px] border border-line bg-beige">
          <img
            src={course.image}
            alt={course.imageAlt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            style={{ objectPosition: course.imagePosition || 'center' }}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>

        <p className="mt-5 text-[15.5px] leading-relaxed text-body">{course.overview}</p>

        <section className="mt-9" aria-labelledby="course-curriculum-m-heading">
          <h2 id="course-curriculum-m-heading" className="font-display text-[26px] font-semibold text-espresso">
            Curriculum
          </h2>
          <div className="mt-5">
            <Accordion items={curriculumItems} idPrefix="curriculum-m" variant="mobile" defaultOpenIndex={0} />
          </div>
        </section>

        <section className="mt-10" aria-labelledby="course-outcomes-m-heading">
          <h2 id="course-outcomes-m-heading" className="font-display text-[26px] font-semibold text-espresso">
            Learning Outcomes
          </h2>
          <ul className="mt-5 flex flex-col gap-3">
            {course.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-3 text-[15px] leading-relaxed text-body">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso">
                  <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                {outcome}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="course-related-m-heading">
          <h2 id="course-related-m-heading" className="font-display text-[26px] font-semibold text-espresso">
            Related Courses
          </h2>
          <div className="mt-2 border-t border-line">
            {related.map((relatedCourse) => (
              <MobileCourseRow key={relatedCourse.slug} course={relatedCourse} />
            ))}
          </div>
        </section>
      </div>

      {/* ---------- Desktop top (unchanged ≥768px) ---------- */}
      <div className="shell hidden pb-20 pt-10 md:block md:pt-14">
        <div className="hidden sm:block">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Courses', to: '/courses' },
              { label: course.title },
            ]}
          />
        </div>
        <Link
          to="/courses"
          className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-espresso sm:hidden"
        >
          <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
          All Courses
        </Link>

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-[24px] border border-line bg-beige">
              <img
                src={course.image}
                alt={course.imageAlt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                style={{ objectPosition: course.imagePosition || 'center' }}
                className="aspect-[5/4] w-full object-cover lg:aspect-[4/5]"
              />
            </div>
          </Reveal>

          <div>
            <p className="eyebrow">Mangalam Academy</p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,2rem+2vw,3.4rem)] font-semibold leading-[1.1] text-espresso">
              {course.title}
            </h1>
            <p className="mt-5 text-[17px] leading-relaxed text-body">{course.overview}</p>

            {metaItems.length > 0 ? (
              <dl className="mt-8 grid grid-cols-2 gap-3">
                {metaItems.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-line bg-beige/70 px-4 py-3">
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">{item.label}</dt>
                    <dd className="mt-1 text-[15px] font-medium text-espresso">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="#course-enquiry" variant="primary" className="w-full sm:w-auto">
                Enquire for Admission
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <Button variant="secondary" to="/courses" className="w-full sm:w-auto">
                All Courses
              </Button>
            </div>
          </div>
        </div>

        {/* Curriculum */}
        <section className="mt-20" aria-labelledby="curriculum-heading">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="What You Will Learn"
                title="Course Curriculum"
                description="Four focused modules, taught step by step with guided practical work."
              />
            </div>
            <Reveal delay={0.08} className="lg:col-span-8">
              <Accordion items={curriculumItems} idPrefix="curriculum" />
            </Reveal>
          </div>
        </section>

        {/* Learning outcomes */}
        <section className="mt-20" aria-labelledby="outcomes-heading">
          <SectionHeading eyebrow="After This Course" title="Learning Outcomes" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {course.outcomes.map((outcome, index) => (
              <Reveal key={outcome} delay={(index % 2) * 0.06}>
                <div className="flex h-full items-start gap-3.5 rounded-2xl border border-line bg-cream p-5">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-soft text-espresso">
                    <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <p className="text-[15px] font-medium leading-relaxed text-espresso">{outcome}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* Enquiry — single render, one id (mobile sticky hides when this intersects) */}
      <section id="course-enquiry" className="shell scroll-mt-20 pb-24 pt-2 md:pt-0" aria-labelledby="course-enquiry-heading">
        <Reveal>
          <div className="grid gap-8 rounded-[24px] border border-line bg-cream p-5 shadow-soft sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Admission Enquiry</p>
              <h2 id="course-enquiry-heading" className="mt-4 font-display text-[28px] font-semibold leading-tight text-espresso md:text-[36px]">
                Interested in {course.title}?
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-body">
                Request a callback and the academy will share the current schedule, kit details and admission steps
                for this course.
              </p>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm mode="course" presetCourseSlug={course.slug} idPrefix="course-detail" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Related courses — desktop grid only (mobile rows above) */}
      <section className="shell hidden pb-20 md:block" aria-labelledby="related-courses-heading">
        <SectionHeading eyebrow="Continue Exploring" title="Related Courses" />
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:gap-8">
          {related.map((relatedCourse, index) => (
            <Reveal key={relatedCourse.slug} delay={index * 0.08}>
              <CourseCard course={relatedCourse} />
            </Reveal>
          ))}
        </div>
      </section>

      <MobileStickyAction label="Enquire for Admission" href="#course-enquiry" hidden={nearForm} />
    </>
  );
}
