import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MonitorSmartphone } from 'lucide-react';

export default function CourseCard({ course }) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        to={`/courses/${course.slug}`}
        className="block overflow-hidden rounded-[20px] border border-line bg-beige focus-visible:rounded-[20px]"
        aria-label={`${course.title} — view course details`}
      >
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={course.image}
            alt={course.imageAlt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: course.imagePosition || 'center' }}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-display text-[24px] font-semibold leading-snug text-espresso">
          <Link to={`/courses/${course.slug}`} className="transition-colors hover:text-[#6b4130]">
            {course.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-body">{course.shortDescription}</p>
        {(course.duration || course.format) && (
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] font-medium text-muted">
            {course.duration ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> {course.duration}
              </span>
            ) : null}
            {course.format ? (
              <span className="inline-flex items-center gap-1.5">
                <MonitorSmartphone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> {course.format}
              </span>
            ) : null}
          </p>
        )}
        <Link
          to={`/courses/${course.slug}`}
          className="mt-4 inline-flex min-h-[48px] items-center gap-2 text-[15px] font-semibold text-espresso underline-offset-4 hover:underline"
        >
          View Course Details
          <ArrowRight className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
