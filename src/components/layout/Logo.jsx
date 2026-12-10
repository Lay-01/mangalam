import { Link } from 'react-router-dom';

export default function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="inline-flex min-w-0 items-center gap-2.5 min-[400px]:gap-3" aria-label="Mangalam — home">
      <svg width="42" height="30" viewBox="0 0 48 34" fill="none" aria-hidden="true" className="h-[25px] w-9 shrink-0 min-[400px]:h-[30px] min-[400px]:w-[42px]">
        <path
          d="M24 3c4.2 5 6.2 9.4 6.2 13.5 0 5-2.8 8.6-6.2 11.2-3.4-2.6-6.2-6.2-6.2-11.2C17.8 12.4 19.8 8 24 3z"
          fill="#EBC692"
          stroke="#42251C"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M7 13c5.2.8 9.4 3.2 12 6.8-2 4.4-5.9 7.1-10.3 7.5C6.4 24.6 6.6 18.4 7 13z"
          fill="#EBC692"
          fillOpacity="0.65"
          stroke="#42251C"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M41 13c-5.2.8-9.4 3.2-12 6.8 2 4.4 5.9 7.1 10.3 7.5 2.3-2.7 2.1-8.9 1.7-14.3z"
          fill="#EBC692"
          fillOpacity="0.65"
          stroke="#42251C"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M10 29.5c4.2 2.4 9 3.5 14 3.5s9.8-1.1 14-3.5" stroke="#42251C" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span className="flex min-w-0 flex-col">
        <span className="font-display text-[22px] font-semibold leading-none tracking-wide text-espresso min-[400px]:text-[26px]">Mangalam</span>
        <span className="mt-1 text-[7.5px] font-semibold uppercase tracking-[0.24em] text-muted min-[400px]:text-[8.5px]">
          Makeup Academy &amp; Studio
        </span>
      </span>
    </Link>
  );
}
