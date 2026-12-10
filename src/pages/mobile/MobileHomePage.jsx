import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../../components/shared/Reveal.jsx';
import { images } from '../../data/images.js';

/*
 * Mobile-only (<768px) Two-Journey landing page.
 * Initial viewport shows ONLY: header (logo + hamburger), welcome section,
 * and the two journey cards. No scrolling content below — customers must
 * navigate via a journey card or the hamburger sidebar to reach any other page.
 * Desktop (>=768px) is untouched.
 */
export default function MobileHomePage() {
  return (
    <div className="md:hidden min-h-screen">
      {/* ---------- Welcome ---------- */}
      <section className="px-5 pt-10 min-[400px]:pt-12" aria-label="Introduction">
        <Reveal>
          <p className="eyebrow">Welcome to Mangalam</p>
          <h1 className="mt-4 font-display text-[34px] font-semibold leading-[1.15] text-espresso min-[400px]:text-[36px]">
            Your beauty journey starts here.
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-body">What are you looking for today?</p>
        </Reveal>
      </section>

      {/* ---------- Journey 1 — Makeup Services ---------- */}
      <section className="px-5 pt-8" aria-label="Book makeup services">
        <Reveal>
          <Link
            to="/services"
            className="group flex items-center gap-4 rounded-[20px] bg-gold p-5 shadow-sm transition-all duration-200 hover:bg-gold-hover active:scale-[0.99] min-[400px]:gap-5"
            aria-label="I want to book makeup — explore services"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso/70">
                For your special day
              </span>
              <span className="mt-2 block font-display text-[26px] font-semibold leading-[1.15] text-espresso">
                I want to book makeup.
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-espresso underline-offset-4 group-hover:underline">
                Explore Services
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
            </span>
            <span className="w-[38%] shrink-0 overflow-hidden rounded-[14px] border border-espresso/10 min-[400px]:w-[40%]">
              <img
                src={images.heroBride}
                alt="Indian bride in a red lehenga with gold jewellery and mehndi, smiling with eyes closed"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
                style={{ objectPosition: 'center 22%' }}
              />
            </span>
          </Link>
        </Reveal>
      </section>

      {/* ---------- Journey 2 — Makeup Academy ---------- */}
      <section className="px-5 pt-4" aria-label="Learn makeup at the academy">
        <Reveal delay={0.06}>
          <Link
            to="/courses"
            className="group flex items-center gap-4 rounded-[20px] border border-line bg-beige p-5 shadow-sm transition-all duration-200 hover:bg-gold-soft active:scale-[0.99] min-[400px]:gap-5"
            aria-label="I want to learn makeup — discover courses"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B4F]">
                For aspiring artists
              </span>
              <span className="mt-2 block font-display text-[26px] font-semibold leading-[1.15] text-espresso">
                I want to learn makeup.
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-espresso underline-offset-4 group-hover:underline">
                Discover Courses
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
            </span>
            <span className="w-[38%] shrink-0 overflow-hidden rounded-[14px] border border-espresso/10 min-[400px]:w-[40%]">
              <img
                src={images.eyeDetail}
                alt="Close-up of professional eye makeup with shimmer eyeshadow and lashes"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
                style={{ objectPosition: 'center 28%' }}
              />
            </span>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
