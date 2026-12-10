import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1 text-[14px] text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1">
              {index > 0 ? <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> : null}
              {isLast || !item.to ? (
                <span aria-current="page" className="font-medium text-espresso">
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="transition-colors hover:text-espresso">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
