import { images } from './images';

export const courses = [
  {
    slug: 'professional-makeup-artist-course',
    title: 'Professional Makeup Artist Course',
    image: images.eyeDetail,
    imageAlt: 'Close-up of professional eye makeup application with shimmer eyeshadow and lashes',
    imagePosition: 'center 30%',
    shortDescription:
      'Build strong foundations in makeup fundamentals, skin preparation, product knowledge and professional techniques.',
    overview:
      'This course is the foundation of a professional makeup career. You will learn how makeup works beneath the surface — skin types, preparation, colour and product selection — and practise complete looks with guidance at every step, so technique and creativity grow together.',
    duration: '',
    format: '',
    eligibility: '',
    fees: '',
    curriculum: [
      {
        title: 'Makeup Fundamentals',
        topics: ['Understanding makeup and its purposes', 'Face shapes, features and proportions', 'Brushes and tools — use and care', 'Colour theory for Indian skin tones'],
      },
      {
        title: 'Skin Preparation & Base',
        topics: ['Skin analysis and skin types', 'Cleansing, moisturising and priming', 'Foundations, concealers and colour correction', 'Contouring, highlighting and setting'],
      },
      {
        title: 'Product Knowledge',
        topics: ['Foundation, blush, bronzer and highlighter ranges', 'Eye products, liners and lip products', 'Choosing products for different skin types', 'Building a professional kit'],
      },
      {
        title: 'Professional Techniques',
        topics: ['Day, party and evening makeup looks', 'Eye makeup variations and blending', 'Lip shapes and finishes', 'Complete look creation and finishing'],
      },
    ],
    outcomes: [
      'Confidently prepare skin and create a flawless base',
      'Select and use professional products correctly',
      'Create complete day-to-evening makeup looks',
      'Present your work professionally to clients',
    ],
  },
  {
    slug: 'bridal-makeup-specialization',
    title: 'Bridal Makeup Specialization',
    image: images.bridalProfile,
    imageAlt: 'Bridal makeup look with gold maang tikka, jhumka earrings and an embroidered veil',
    imagePosition: 'center 25%',
    shortDescription:
      'Specialise in Indian bridal looks and wedding-function makeup with advanced techniques and complete look creation.',
    overview:
      'Designed for artists who want to specialise in bridal work, this course goes deep into Indian bridal aesthetics — traditional and contemporary looks, wedding-function makeup for every ceremony, and the complete styling details that bring a bridal look together.',
    duration: '',
    format: '',
    eligibility: '',
    fees: '',
    curriculum: [
      {
        title: 'Indian Bridal Looks',
        topics: ['Traditional North Indian bridal look', 'Regional bridal variations', 'Contemporary bridal styling', 'Working with outfit and jewellery'],
      },
      {
        title: 'Wedding Function Makeup',
        topics: ['Engagement and reception looks', 'Haldi and mehendi looks', 'Sangeet glamour makeup', 'Reception and evening looks'],
      },
      {
        title: 'Advanced Bridal Techniques',
        topics: ['Long-wear bridal base techniques', 'Advanced eye makeup for brides', 'Lashes, setting and touch-up strategy', 'Photography-friendly finishing'],
      },
      {
        title: 'Complete Look Creation',
        topics: ['Coordinating hairstyling with makeup', 'Saree and lehenga draping basics', 'Jewellery placement and finishing', 'Client consultation and trial sessions'],
      },
    ],
    outcomes: [
      'Create complete Indian bridal looks end to end',
      'Design makeup for every wedding function',
      'Use advanced, long-wear bridal techniques',
      'Consult clients and plan bridal looks professionally',
    ],
  },
  {
    slug: 'advanced-hairstyling-course',
    title: 'Advanced Hairstyling Course',
    image: images.seatedMirror,
    imageAlt: 'Bride with styled hair, gold jewellery and an embroidered red lehenga',
    imagePosition: 'top center',
    shortDescription:
      'Master bridal hairstyles, styling techniques, hair preparation and professional finishing.',
    overview:
      'Hairstyling is half of every great bridal look. This course develops your eye and hands for bridal and occasion hairstyling — preparation, classic and contemporary styles, and the finishing skills that keep a style in place through a full celebration.',
    duration: '',
    format: '',
    eligibility: '',
    fees: '',
    curriculum: [
      {
        title: 'Hair Preparation',
        topics: ['Hair types, texture and health', 'Washing, drying and heat protection', 'Sectioning and backcombing basics', 'Tools and styling products'],
      },
      {
        title: 'Bridal Hairstyles',
        topics: ['Traditional bridal buns', 'Braided bridal hairstyles', 'Floral and accessory placement', 'Working with dupatta and veils'],
      },
      {
        title: 'Styling Techniques',
        topics: ['Curls, waves and straightening', 'Twists, plaits and updos', 'Half-up and open hairstyles', 'Modern occasion styles'],
      },
      {
        title: 'Professional Finishing',
        topics: ['Setting and securing a style', 'Fixing and finishing products', 'Hairstyling for different face shapes', 'Last-minute adjustments and touch-ups'],
      },
    ],
    outcomes: [
      'Prepare all hair types for styling',
      'Create classic bridal hairstyles confidently',
      'Combine hair, makeup and draping into one look',
      'Finish and secure styles professionally',
    ],
  },
];

export const getCourseBySlug = (slug) => courses.find((c) => c.slug === slug);
