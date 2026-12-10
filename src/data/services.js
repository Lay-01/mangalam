import { images } from './images';
import {
  Sparkles,
  Camera,
  Briefcase,
  Layers,
  Wind,
  Scissors,
  Shirt,
} from 'lucide-react';

const look = (src, alt) => ({ src, alt });

export const services = [
  {
    slug: 'bridal-makeup',
    title: 'Bridal Makeup',
    category: 'wedding',
    tagline: 'Complete traditional bridal look, tailored to you.',
    description:
      'Our signature bridal makeup is designed around your outfit, jewellery and personal style. From skin preparation to the final setting touches, every detail is planned so you look radiant and feel comfortable through your wedding day.',
    included: [
      'Pre-booking consultation to understand your look and outfit',
      'Skin preparation and professional makeup application',
      'Hairstyling coordination for the bridal look',
      'Setting and finishing for long-wear comfort',
    ],
    image: images.heroBride,
    imageAlt: 'Indian bride in a red lehenga with gold jewellery and mehndi, smiling with eyes closed',
    imagePosition: 'center 25%',
    gallery: [
      look(images.heroBride, 'Indian bride in red lehenga with gold jewellery and mehndi'),
      look(images.bridalProfile, 'Bridal profile with gold maang tikka, jhumka earrings and embroidered veil'),
      look(images.seatedMirror, 'Bride in an embroidered red lehenga seated beside an ornate gold mirror'),
    ],
  },
  {
    slug: 'engagement-makeup',
    title: 'Engagement Makeup',
    category: 'wedding',
    tagline: 'Soft, glowing makeup for your ring ceremony.',
    description:
      'Engagement makeup balances freshness with polish. We create a soft-glam look that photographs beautifully and complements your engagement outfit and jewellery.',
    included: [
      'Look consultation based on outfit and occasion',
      'Skin preparation and soft-glam makeup application',
      'Hairstyling to match your outfit and jewellery',
      'Finishing touches for a long-lasting glow',
    ],
    image: images.southIndianBride,
    imageAlt: 'Indian bride in a green and pink silk saree with temple jewellery holding a decorative mirror',
    imagePosition: 'center 20%',
    gallery: [
      look(images.southIndianBride, 'Bride in a silk saree with temple jewellery holding a peacock mirror'),
      look(images.smilingPortrait, 'Smiling bride with nath and henna-decorated hands'),
      look(images.archLehenga, 'Bride in a red embroidered lehenga standing before a decorative arch'),
    ],
  },
  {
    slug: 'haldi-makeup',
    title: 'Haldi Makeup',
    category: 'wedding',
    tagline: 'Fresh, natural makeup for the haldi ceremony.',
    description:
      'Haldi celebrations call for light, fresh and skin-like makeup. We keep the base minimal and radiant so you feel comfortable in the sunshine, colour and candid photographs of the morning.',
    included: [
      'Lightweight, fresh-feeling base makeup',
      'Simple, natural eye and lip looks',
      'Basic hairstyling options on request',
      'Finishing suited to a daytime outdoor function',
    ],
    image: images.smilingPortrait,
    imageAlt: 'Smiling bride with a nath, gold jewellery and intricate henna on her hands',
    imagePosition: 'center 20%',
    gallery: [
      look(images.smilingPortrait, 'Smiling bride with henna hands and gold jewellery'),
      look(images.heroBride, 'Bride in red lehenga with gold jewellery and mehndi'),
      look(images.bengaliBride, 'Bride in a white and red saree with a floral garland'),
    ],
  },
  {
    slug: 'mehendi-makeup',
    title: 'Mehendi Makeup',
    category: 'wedding',
    tagline: 'Colourful, camera-friendly makeup for mehendi day.',
    description:
      'Mehendi is a celebration of colour, music and photographs. Your makeup is kept fresh and expressive, designed to sit beautifully alongside your outfit and henna.',
    included: [
      'Fresh base makeup suited to a daytime function',
      'Eye and lip colours coordinated with your outfit',
      'Hairstyling options on request',
      'Setting for comfort through the celebration',
    ],
    image: images.eyeDetail,
    imageAlt: 'Close-up of bridal eye makeup with a nath, gold jewellery and a henna-decorated hand',
    imagePosition: 'center 30%',
    gallery: [
      look(images.eyeDetail, 'Close-up of shimmering bridal eye makeup and henna hand'),
      look(images.smilingPortrait, 'Bride with henna hands, bangles and a nath'),
      look(images.heroBride, 'Bride in red lehenga with mehndi and gold bangles'),
    ],
  },
  {
    slug: 'sangeet-makeup',
    title: 'Sangeet Makeup',
    category: 'wedding',
    tagline: 'Glamorous evening makeup made to last the dance floor.',
    description:
      'Sangeet nights need makeup with staying power and sparkle. We build a glamorous evening look with emphasis on the eyes, balanced so it stays flawless through performances and photographs.',
    included: [
      'Evening consultation and look planning',
      'Long-wear base and glam eye makeup',
      'Hairstyling suited to an evening function',
      'Setting spray finishing for longevity',
    ],
    image: images.seatedMirror,
    imageAlt: 'Bride in a heavily embroidered red lehenga seated beside an ornate oval mirror',
    imagePosition: 'center 25%',
    gallery: [
      look(images.seatedMirror, 'Bride in embroidered red lehenga beside an ornate mirror'),
      look(images.bridalProfile, 'Bridal profile with gold jewellery and embroidered veil'),
      look(images.sunburstMirror, 'Bride adjusting her nath in front of a sunburst mirror'),
    ],
  },
  {
    slug: 'reception-makeup',
    title: 'Reception Makeup',
    category: 'wedding',
    tagline: 'Polished reception glamour for the evening spotlight.',
    description:
      'Reception makeup is all about refined glamour under evening lights and cameras. We create a polished look with defined features and a radiant finish that complements your reception outfit.',
    included: [
      'Reception look consultation',
      'Polished base with defined eyes and lips',
      'Hairstyling coordinated with the outfit',
      'Finishing for an elegant, long-lasting look',
    ],
    image: images.archLehenga,
    imageAlt: 'Bride in a flowing red embroidered lehenga standing before a jaali arch with flowers',
    imagePosition: 'center 20%',
    gallery: [
      look(images.archLehenga, 'Bride in red lehenga before a decorative floral arch'),
      look(images.heroBride, 'Bride in red lehenga with gold jewellery and mehndi'),
      look(images.bridalProfile, 'Bridal profile close-up with gold maang tikka and veil'),
    ],
  },
  {
    slug: 'party-makeup',
    title: 'Party Makeup',
    category: 'other',
    tagline: 'Fresh party glamour for evenings and celebrations.',
    description:
      'From birthday evenings to festive gatherings, party makeup is tailored to your outfit and the occasion — soft and natural, or defined and glamorous, as you prefer.',
    included: ['Look consultation', 'Skin prep and makeup application', 'Basic hairstyling on request'],
    icon: Sparkles,
    image: images.smilingPortrait,
    imageAlt: 'Glowing makeup look with a nath and gold jewellery',
    imagePosition: 'center 25%',
    gallery: [look(images.smilingPortrait, 'Glowing makeup look with gold jewellery')],
  },
  {
    slug: 'photoshoot-makeup',
    title: 'Photoshoot Makeup',
    category: 'other',
    tagline: 'Camera-ready makeup for shoots and portfolios.',
    description:
      'Photoshoot makeup is calibrated for lenses and lighting, so your features read clearly on camera without looking heavy in person, whatever the concept of the shoot.',
    included: ['Concept-based look discussion', 'Camera-calibrated makeup application', 'Touch-up guidance during the shoot'],
    icon: Camera,
    image: images.sunburstMirror,
    imageAlt: 'Editorial bridal look reflected in a decorative sunburst mirror',
    imagePosition: 'center 30%',
    gallery: [look(images.sunburstMirror, 'Editorial beauty look in a sunburst mirror')],
  },
  {
    slug: 'corporate-event-makeup',
    title: 'Corporate & Event Makeup',
    category: 'other',
    tagline: 'Polished, professional makeup for events and appearances.',
    description:
      'A refined, professional finish for corporate events, award nights and public appearances — polished and confident, never overdone.',
    included: ['Occasion-based consultation', 'Polished professional makeup', 'Hairstyling options on request'],
    icon: Briefcase,
    image: images.southIndianBride,
    imageAlt: 'Polished traditional makeup look with silk saree and gold jewellery',
    imagePosition: 'center 25%',
    gallery: [look(images.southIndianBride, 'Polished makeup look with silk saree and temple jewellery')],
  },
  {
    slug: 'hd-makeup',
    title: 'HD Makeup',
    category: 'other',
    tagline: 'Flawless high-definition finish for close-up cameras.',
    description:
      'HD makeup techniques create a seamless, skin-like finish that holds up beautifully in high-resolution photography and close-up video, with emphasis on texture and detail.',
    included: ['Skin analysis and preparation', 'HD base and detailing techniques', 'Eye makeup tailored to your features'],
    icon: Layers,
    image: images.eyeDetail,
    imageAlt: 'Close-up of detailed HD eye makeup with shimmer and lashes',
    imagePosition: 'center 30%',
    gallery: [look(images.eyeDetail, 'Detailed HD eye makeup close-up')],
  },
  {
    slug: 'airbrush-makeup',
    title: 'Airbrush Makeup',
    category: 'other',
    tagline: 'Lightweight, even airbrush finish with long wear.',
    description:
      'Airbrush makeup applies a fine, even mist of product for a smooth, lightweight finish that is known for its longevity — a popular choice for long wedding days.',
    included: ['Suitability discussion for your skin type', 'Airbrush base application', 'Setting and finishing touches'],
    icon: Wind,
    image: images.bridalProfile,
    imageAlt: 'Smooth bridal makeup finish with gold jewellery in profile',
    imagePosition: 'center 25%',
    gallery: [look(images.bridalProfile, 'Smooth bridal finish with gold jewellery')],
  },
  {
    slug: 'hairstyling',
    title: 'Hairstyling',
    category: 'other',
    tagline: 'Bridal and occasion hairstyles, finished professionally.',
    description:
      'From traditional bridal buns adorned with flowers and jewellery to soft waves and braids, our hairstyling is planned around your outfit, jewellery and face shape.',
    included: ['Hairstyle consultation', 'Hair preparation and styling', 'Setting and accessory placement'],
    icon: Scissors,
    image: images.seatedMirror,
    imageAlt: 'Bride with styled hair and gold jewellery seated beside a mirror',
    imagePosition: 'top center',
    gallery: [look(images.seatedMirror, 'Styled bridal hair with gold jewellery')],
  },
  {
    slug: 'saree-draping',
    title: 'Saree Draping',
    category: 'other',
    tagline: 'Neat, comfortable saree draping for your occasion.',
    description:
      'A well-draped saree sits beautifully and comfortably all day. We offer traditional and contemporary draping styles matched to your saree, blouse and occasion.',
    included: ['Drape style consultation', 'Traditional or contemporary draping', 'Pleat and pin finishing for comfort'],
    icon: Shirt,
    image: images.southIndianBride,
    imageAlt: 'Silk saree worn with traditional temple jewellery and a decorative waist belt',
    imagePosition: 'center 35%',
    gallery: [look(images.southIndianBride, 'Silk saree with traditional draping and temple jewellery')],
  },
];

export const weddingServices = services.filter((s) => s.category === 'wedding');
export const otherServices = services.filter((s) => s.category === 'other');
export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);
