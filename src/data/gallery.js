import { images } from './images';

export const galleryFilters = [
  'All',
  'Bridal',
  'Engagement',
  'Wedding Functions',
  'Party & Events',
  'Hairstyling',
  "Students' Work",
];

export const galleryImages = [
  {
    id: 'hero-bride',
    src: images.heroBride,
    alt: 'Indian bride in a red lehenga with gold jewellery, red bangles and intricate mehndi, smiling with eyes closed',
    caption: 'Traditional bridal look with gold jewellery',
    categories: ['Bridal'],
  },
  {
    id: 'bridal-profile',
    src: images.bridalProfile,
    alt: 'Bridal profile portrait with a gold maang tikka, jhumka earrings, nath and an embroidered veil',
    caption: 'Bridal jewellery and makeup detail',
    categories: ['Bridal'],
  },
  {
    id: 'south-indian',
    src: images.southIndianBride,
    alt: 'Bride in a green and pink silk saree with temple jewellery holding a decorative peacock mirror',
    caption: 'South Indian bridal saree look',
    categories: ['Wedding Functions', 'Engagement'],
  },
  {
    id: 'seated-mirror',
    src: images.seatedMirror,
    alt: 'Bride in a heavily embroidered red lehenga with gold jewellery seated beside an ornate oval mirror',
    caption: 'Full bridal look with styled hair',
    categories: ['Bridal', 'Hairstyling'],
  },
  {
    id: 'arch-lehenga',
    src: images.archLehenga,
    alt: 'Bride in a flowing red embroidered lehenga standing before a decorative jaali arch with red and white flowers',
    caption: 'Reception-ready lehenga look',
    categories: ['Wedding Functions', 'Bridal'],
  },
  {
    id: 'eye-detail',
    src: images.eyeDetail,
    alt: 'Close-up of bridal eye makeup with shimmer eyeshadow and a large nath, henna visible on the hand',
    caption: 'Eye makeup detail',
    categories: ['Bridal'],
  },
  {
    id: 'smiling-portrait',
    src: images.smilingPortrait,
    alt: 'Smiling bride with a nath, sparkling jewellery and henna-decorated hands against a warm background',
    caption: 'Engagement-ready glow',
    categories: ['Engagement', 'Bridal'],
  },
  {
    id: 'bengali-bride',
    src: images.bengaliBride,
    alt: 'Bengali bride in a white and red saree with a floral garland, gold jewellery and alta on her fingertips',
    caption: 'Traditional Bengali bridal look',
    categories: ['Wedding Functions', 'Hairstyling'],
  },
  {
    id: 'sunburst-mirror',
    src: images.sunburstMirror,
    alt: 'Bride in red bridal attire adjusting her nath while looking into a round sunburst mirror',
    caption: 'Editorial bridal portrait',
    categories: ['Bridal'],
  },
];
