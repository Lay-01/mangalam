import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/shared/Reveal.jsx';
import { galleryFilters, galleryImages } from '../data/gallery.js';

const PAGE_SIZE = 6;

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const returnFocusRef = useRef(null);
  const touchStartXRef = useRef(null);

  const filtered =
    activeFilter === 'All' ? galleryImages : galleryImages.filter((image) => image.categories.includes(activeFilter));
  const visible = filtered.slice(0, visibleCount);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const stepLightbox = useCallback(
    (direction) => {
      setLightboxIndex((current) => {
        if (current === null) return current;
        const next = current + direction;
        if (next < 0) return filtered.length - 1;
        if (next > filtered.length - 1) return 0;
        return next;
      });
    },
    [filtered.length],
  );

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeFilter]);

  const isLightboxOpen = lightboxIndex !== null;

  useEffect(() => {
    if (!isLightboxOpen) return undefined;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowRight') stepLightbox(1);
      if (event.key === 'ArrowLeft') stepLightbox(-1);
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus?.();
    };
  }, [isLightboxOpen, closeLightbox, stepLightbox]);

  const openLightbox = (index, event) => {
    returnFocusRef.current = event.currentTarget;
    setLightboxIndex(index);
  };

  const currentImage = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartXRef.current;
    if (Math.abs(delta) > 48) stepLightbox(delta < 0 ? 1 : -1);
    touchStartXRef.current = null;
  };

  return (
    <>
      <Seo
        title="Gallery — Beauty in Every Detail | Mangalam"
        description="A glimpse into Mangalam's bridal artistry, special occasion looks and creative makeup work."
      />

      <section className="pt-8 md:pt-20" aria-labelledby="gallery-heading">
        <div className="shell max-w-3xl">
          <p className="eyebrow">Our Portfolio</p>
          <h1
            id="gallery-heading"
            className="mt-4 font-display text-[clamp(2rem,1.6rem+2.6vw,3.5rem)] font-semibold leading-[1.1] text-espresso"
          >
            Beauty in Every Detail
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-body md:text-[18px]">
            A glimpse into our bridal artistry, special occasion looks and creative makeup work.
          </p>
        </div>
      </section>

      <section className="pb-20 pt-10 md:pb-24" aria-label="Photo gallery">
        <div className="shell">
          <div
            className="flex flex-wrap gap-x-5 gap-y-1 pb-1 md:flex-nowrap md:gap-2 md:overflow-x-auto md:pb-2 md:[-ms-overflow-style:none] md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter photos by category"
          >
            {galleryFilters.map((filter) => {
              const active = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-1 py-2 text-[14px] font-semibold transition-colors duration-200 md:min-h-[44px] md:rounded-full md:px-5 md:py-2.5 ${
                    active
                      ? 'text-espresso after:absolute after:inset-x-1 after:bottom-1 after:h-[3px] after:rounded-full after:bg-gold md:bg-gold md:shadow-sm md:after:hidden'
                      : 'text-espresso/60 hover:text-espresso md:border md:border-line md:bg-cream md:text-espresso/75 md:hover:border-gold-hover'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-[13px] text-muted" aria-live="polite">
            Showing {Math.min(visible.length, filtered.length)} of {filtered.length}{' '}
            {filtered.length === 1 ? 'photo' : 'photos'}
            {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
          </p>

          {visible.length > 0 ? (
            <>
              <div className="mt-6 grid grid-cols-2 gap-3 md:gap-5 md:grid-cols-3 xl:grid-cols-4">
                {visible.map((image, index) => (
                  <Reveal key={image.id} delay={(index % 4) * 0.05}>
                    <button
                      type="button"
                      onClick={(event) => openLightbox(index, event)}
                      aria-label={`View photo: ${image.caption}`}
                      className="group relative block w-full overflow-hidden rounded-[20px] border border-line bg-beige text-left"
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-espresso/25 p-4 opacity-100 transition-all duration-300 group-hover:bg-espresso/25 lg:bg-espresso/0 lg:opacity-0 lg:group-hover:bg-espresso/25 lg:group-hover:opacity-100">
                        <span className="text-[14px] font-medium text-cream">{image.caption}</span>
                        <Expand className="h-5 w-5 shrink-0 text-cream" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </button>
                  </Reveal>
                ))}
              </div>

              {visibleCount < filtered.length ? (
                <div className="mt-12 flex justify-center">
                  <Button variant="secondary" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                    Load More Photos
                  </Button>
                </div>
              ) : null}
            </>
          ) : (
            <div className="mt-8 rounded-[24px] border border-dashed border-line bg-cream px-6 py-16 text-center">
              <h2 className="font-display text-[24px] font-semibold text-espresso">No photos here yet</h2>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-body">
                We are preparing more work for this category. In the meantime, explore the full portfolio.
              </p>
              <div className="mt-7 flex justify-center">
                <Button variant="primary" onClick={() => setActiveFilter('All')}>
                  View All Photos
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {currentImage ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo: ${currentImage.caption}`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:bg-cream/10 sm:right-6 sm:top-6"
            >
              <X className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => stepLightbox(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:bg-cream/10 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepLightbox(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:bg-cream/10 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <figure className="max-h-full max-w-4xl px-12 text-center sm:px-16">
              <motion.img
                key={currentImage.id}
                src={currentImage.src}
                alt={currentImage.alt}
                className="mx-auto max-h-[76vh] w-auto rounded-2xl object-contain"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
              <figcaption className="mt-5">
                <p className="font-display text-[19px] text-cream">{currentImage.caption}</p>
                <p className="mt-1 text-[13px] text-cream/70" aria-live="polite">
                  {(lightboxIndex ?? 0) + 1} of {filtered.length}
                </p>
              </figcaption>
            </figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
