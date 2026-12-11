import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function MobileCourseRow({ course }) {
  return (
    <Link
      to={`/courses/${course.slug}`}
      aria-label={`${course.title} — view course details`}
      className="flex min-h-[64px] items-center justify-between gap-3 border-b border-line py-4"
    >
      <span className="min-w-0 font-display text-[19px] font-semibold leading-snug text-espresso">{course.title}</span>
      <ChevronRight className="h-5 w-5 shrink-0 text-espresso/60" strokeWidth={1.5} aria-hidden="true" />
    </Link>
  );
}
