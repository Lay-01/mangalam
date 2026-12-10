import Button from '../ui/Button.jsx';
import Reveal from './Reveal.jsx';

export default function ConversionCTA({
  title = 'Your Next Beautiful Chapter Starts Here',
  description = 'Whether you are preparing for your special day or beginning your journey as a makeup artist, we would love to guide you.',
  primaryLabel = 'Book a Consultation',
  onPrimary,
  primaryTo,
  secondaryLabel = 'Explore Courses',
  secondaryTo = '/courses',
  className = '',
}) {
  return (
    <section className={`bg-gold ${className}`} aria-label={title}>
      <div className="shell flex flex-col items-center py-16 text-center md:py-20 lg:py-24">
        <Reveal className="flex max-w-2xl flex-col items-center">
          <h2 className="font-display text-[30px] font-semibold leading-[1.15] text-espresso min-[400px]:text-[34px] md:text-[44px]">{title}</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-espresso/80 sm:text-[17px]">{description}</p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button variant="dark" to={primaryTo} onClick={onPrimary} className="w-full sm:w-auto">
              {primaryLabel}
            </Button>
            {secondaryLabel ? (
              <Button variant="outlineLight" to={secondaryTo} className="w-full sm:w-auto">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
