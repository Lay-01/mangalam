import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Flower2 } from 'lucide-react';
import Reveal from '../../components/shared/Reveal.jsx';
import { images } from '../../data/images.js';

/*
 * Mobile-only (<768px) homepage matching the reference mock:
 * left column = "Beauty at Mangalam." + gold rule with star flourish
 * at its foot; right = tall arch portrait; caption centered below;
 * two full-width stacked CTAs (solid espresso / outline).
 * Clicking Book Makeup / Explore Courses shows a micro makeup loader
 * (brush dots + soft pink) for ~350ms before navigating.
 * Desktop (>=768px) handled by HomePage's hidden md:contents block.
 */
export default function MobileHomePage() {
  const navigate = useNavigate();
  const [pending, setPending] = useState(null);

  const journeyTitles = {
    '/services': 'Book Makeup',
    '/courses': 'Explore Courses',
  };

  const handleCtaClick = (event, to) => {
    event.preventDefault();
    if (pending) return;
    setPending(to);
    setTimeout(() => {
      setPending(null);
      navigate(to);
    }, 350);
  };

  return (
    <div className="md:hidden">
      {pending ? (
        <div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-ivory px-5"
          role="status"
          aria-label={`Loading ${journeyTitles[pending]}…`}
        >
          <p className="font-display text-[20px] font-semibold leading-tight text-espresso">
            Loading {journeyTitles[pending]}…
          </p>
          {/* Makeup brush animation: rose bristles with a sweep */}
          <svg
            width="56"
            height="112"
            viewBox="0 0 56 112"
            fill="none"
            aria-hidden="true"
            className="animate-pulse"
          >
            {/* brush handle */}
            <rect x="24" y="78" width="8" height="34" rx="4" fill="#42251C" />
            {/* ferrule */}
            <rect x="18" y="44" width="20" height="34" rx="6" fill="#BC8F5A" stroke="#42251C" strokeWidth="1.5" />
            {/* brush head */}
            <rect x="14" y="8" width="28" height="36" rx="8" fill="#8A6A4B" stroke="#42251C" strokeWidth="1.5" />
            {/* bristles */}
            <rect x="14" y="8" width="28" height="10" rx="5" fill="#C87A7A" />
          </svg>
          <p className="text-center text-[13px] font-medium text-muted">Applying your look…</p>
        </div>
      ) : null}

      <section aria-label="Introduction" className="px-5 pt-5">
        {/* Side-by-side hero: left rules + heading, right arch portrait.
            Height is driven by the portrait; the left column stretches
            to match so the gold rule + flourish anchor its foot. */}
        <div className="flex items-stretch gap-4">
          <Reveal className="flex shrink-0 flex-col">
            <div className="flex flex-1 items-start gap-3 pl-2.5 pt-2">
              <div aria-hidden="true" className="flex h-full flex-col items-center">
                {/* Thin gold vertical rule with a small serif star at the foot */}
                <span className="w-px flex-1 bg-[#C3A06B]" />
                <Flower2 className="mt-1.5 h-4 w-4 shrink-0 text-[#C3A06B]" strokeWidth={1.5} aria-hidden="true" />
              </div>

              <div>
                <h1 className="font-display text-[28px] font-semibold leading-[1.15] text-espresso min-[400px]:text-[32px]">
                  Beauty at
                  <br />
                  Mangalam.
                </h1>
                <p className="mt-3 max-w-[140px] font-display text-[12.5px] font-semibold leading-[1.5] text-muted">
                  Bridal · Party · Academy
                </p>
                <Link
                  to="/contact"
                  aria-label="Contact Us"
                  className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-espresso bg-transparent px-5 py-2.5 text-[14px] font-semibold text-espresso transition-colors hover:bg-espresso hover:text-cream"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 flex-1">
            <div className="relative ml-auto w-full max-w-[252px]">
              <div
                aria-hidden="true"
                className="absolute -inset-x-1.5 -bottom-1.5 -top-1.5 rounded-b-[24px] rounded-t-[999px] border border-[#C9A86A] min-[400px]:-inset-x-2 min-[400px]:-bottom-2 min-[400px]:-top-2"
              />
              <img
                src={images.mobileviewhome}
                alt="Bride in a red and gold saree blouse with temple jewellery, glancing over her shoulder"
                fetchPriority="high"
                decoding="async"
                className="relative aspect-[1/2] w-full rounded-b-[20px] rounded-t-[999px] border border-[#C9A86A] object-cover"
              />
            </div>
          </Reveal>
        </div>

        <p className="mt-5 text-center text-[15px] font-medium text-espresso">Makeup Academy &amp; Bridal Studio</p>
      </section>

      <section aria-label="Choose your journey" className="px-5 pb-10 pt-7">
        <Reveal delay={0.08} className="flex flex-col gap-3">
          <Link
            to="/services"
            aria-label="Book Makeup — explore services"
            className="flex min-h-[56px] w-full items-center justify-center rounded-[18px] bg-espresso px-5 py-3.5 font-display text-[19px] font-semibold text-cream transition-colors hover:bg-[#5a3528] active:bg-[#33200f]"
            onClick={(event) => handleCtaClick(event, '/services')}
          >
            Book Makeup
          </Link>
          <Link
            to="/courses"
            aria-label="Explore Courses — view academy courses"
            className="flex min-h-[56px] w-full items-center justify-center rounded-[18px] border-[1.5px] border-espresso bg-transparent px-5 py-3.5 font-display text-[19px] font-semibold text-espresso transition-colors hover:bg-espresso hover:text-cream"
            onClick={(event) => handleCtaClick(event, '/courses')}
          >
            Explore Courses
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
