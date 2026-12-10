import { ArrowRight, Home } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/shared/Reveal.jsx';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found — Mangalam" description="The page you are looking for could not be found." />
      <section className="section-pad" aria-labelledby="not-found-heading">
        <div className="shell flex flex-col items-center text-center">
          <Reveal className="flex flex-col items-center">
            <p aria-hidden="true" className="font-display text-[64px] font-semibold leading-none text-gold min-[400px]:text-[80px] md:text-[128px]">
              404
            </p>
            <p className="eyebrow mt-4">Page Not Found</p>
            <h1 id="not-found-heading" className="mt-4 max-w-xl font-display text-[30px] font-semibold leading-tight text-espresso min-[400px]:text-[34px] md:text-[44px]">
              This page seems to have wandered off
            </h1>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-body">
              The page you are looking for is not available. Let&apos;s get you back to something beautiful.
            </p>
            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Button variant="primary" to="/" className="w-full sm:w-auto">
                <Home className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                Back to Home
              </Button>
              <Button variant="secondary" to="/services" className="w-full sm:w-auto">
                Explore Services
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
