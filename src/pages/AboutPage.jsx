import { ArrowRight, Gem, GraduationCap, HeartHandshake, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/shared/Seo.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import ConversionCTA from '../components/shared/ConversionCTA.jsx';
import Reveal from '../components/shared/Reveal.jsx';
import { useBooking } from '../components/layout/BookingContext.jsx';
import { images } from '../data/images.js';

const values = [
  {
    icon: Sparkles,
    title: 'Personalized Artistry',
    text: 'Every look begins with you — your features, your outfit, your comfort — never a template.',
  },
  {
    icon: GraduationCap,
    title: 'Practical Education',
    text: 'Students learn by doing, with guided practice that builds real, professional technique.',
  },
  {
    icon: Gem,
    title: 'Attention to Detail',
    text: 'From skin preparation to the last setting touch, small details are what make a look last.',
  },
  {
    icon: HeartHandshake,
    title: 'Professional Care',
    text: 'Calm, respectful service for brides, clients and students at every step of the journey.',
  },
];

const studioImages = [
  { src: images.seatedMirror, alt: 'Bride in an embroidered red lehenga seated beside an ornate gold mirror' },
  { src: images.archLehenga, alt: 'Bride in a red embroidered lehenga standing before a decorative jaali arch' },
  { src: images.southIndianBride, alt: 'Bride in a silk saree with temple jewellery holding a decorative mirror' },
];

export default function AboutPage() {
  const { openBooking } = useBooking();

  return (
    <>
      <Seo
        title="About Mangalam — Makeup Academy & Studio"
        description="Meet Mangalam, a makeup academy and professional beauty studio built on creativity, individuality, practical education and personalized makeup services."
      />

      {/* Our story */}
      <section className="pt-8 md:pt-20" aria-labelledby="about-story-heading">
        <div className="shell grid items-center gap-8 lg:gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow">About Mangalam</p>
              <h1
                id="about-story-heading"
                className="mt-4 font-display text-[clamp(2rem,1.6rem+2.6vw,3.5rem)] font-semibold leading-[1.1] text-espresso"
              >
                Where Beauty Meets Passion
              </h1>
              <p className="mt-5 text-[17px] leading-relaxed text-body">
                Mangalam brings together a professional makeup studio and a makeup academy under one roof. In the
                studio, we create personalized bridal and occasion looks that celebrate the person wearing them. In
                the academy, we teach the craft behind those looks — honestly, practically, and with care.
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-body">
                Our work is guided by a simple belief: makeup should never mask who you are. It should reveal your
                best self — and, for our students, reveal a career they can be proud of.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  to="/services"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[20px] border border-line bg-cream px-5 py-2.5 text-[15px] font-semibold text-espresso shadow-sm transition-colors hover:bg-gold hover:text-espresso"
                >
                  <ArrowRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  View Makeup Services
                </Link>
                <Link
                  to="/courses"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[20px] border border-line bg-cream px-5 py-2.5 text-[15px] font-semibold text-espresso shadow-sm transition-colors hover:bg-gold hover:text-espresso"
                >
                  <ArrowRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  Explore the Academy
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <div aria-hidden="true" className="absolute inset-x-8 top-6 bottom-0 rounded-b-[28px] rounded-t-full bg-beige" />
            <img
              src={images.sunburstMirror}
              alt="Bride in red bridal attire adjusting her nath while looking into a round sunburst mirror"
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-b-[20px] rounded-t-full border border-line/70 object-cover"
              style={{ objectPosition: 'center 30%' }}
            />
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-pad mt-16 bg-cream md:mt-20" aria-labelledby="philosophy-heading">
        <div className="shell max-w-3xl text-center">
          <SectionHeading eyebrow="Our Philosophy" title="Celebrating Individual Beauty" align="center" className="mx-auto" />
          <Reveal delay={0.1}>
            <p className="mt-6 text-[17px] leading-relaxed text-body">
              No two faces are the same, and no two celebrations ask for the same look. That is why every Mangalam
              look starts with listening — to your outfit, your jewellery, your venue, and how you want to feel when
              you catch your reflection.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-body">
              The same philosophy shapes our teaching. We do not train students to copy a single style; we train them
              to observe, adapt and create — with strong fundamentals, professional products, and the confidence that
              comes from real, guided practice.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad" aria-labelledby="values-heading">
        <div className="shell">
          <SectionHeading
            eyebrow="What Makes Mangalam Different"
            title="Four Values Behind Every Look"
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.07} className="flex flex-col items-center text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-line bg-cream text-[#9A7B4F]">
                    <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[21px] font-semibold text-espresso">{value.title}</h3>
                  <p className="mt-2 max-w-[260px] text-[15px] leading-relaxed text-body">{value.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team profiles render here once real founder/team photos, names and bios are provided. */}

      {/* Studio work */}
      <section className="section-pad bg-beige/60" aria-labelledby="studio-heading">
        <div className="shell">
          <SectionHeading
            eyebrow="Our Academy and Studio"
            title="Work From the Studio"
            description="A glimpse of the looks created at Mangalam — bridal artistry in progress and complete."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {studioImages.map((image, index) => (
              <Reveal key={image.src} delay={index * 0.07}>
                <div className="overflow-hidden rounded-[20px] border border-line">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConversionCTA onPrimary={() => openBooking()} />
    </>
  );
}
