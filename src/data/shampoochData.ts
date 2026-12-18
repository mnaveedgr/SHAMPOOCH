export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface WeightTier {
  label: string;
  weightRange: string;
  price: number;
}

export interface GroomPackage {
  id: string;
  number: string;
  name: string;
  startingPrice: string;
  summary: string;
  includes: string[];
  note: string;
  restriction?: string;
  tiers: WeightTier[];
}

export interface AlaCarteItem {
  id: string;
  name: string;
  priceLabel: string;
  numericPrice: number;
}

export interface CatServiceItem {
  id: string;
  name: string;
  priceLabel: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export interface BusinessHour {
  day: string;
  dayIndex: number; // 0 = Sun, 1 = Mon, ...
  hours: string;
  isOpen: boolean;
}

export const SITE_INFO = {
  brandName: 'Shampooch',
  tagline: 'Best Pet Grooming in San Diego.',
  subTagline: 'Book an appointment!',
  phoneDisplay: '(619) 425-5848',
  phoneRaw: '(619)425-5848',
  phoneHref: 'tel:+16194255848',
  address: '1034 Broadway Ste. 101, Chula Vista, CA 91911',
  bookingUrl: 'https://l.fresha.com/3t829pgxj',
  mapsUrl:
    'https://www.google.com/maps/place/Shampooch/@32.6094334,-117.0892722,14.27z/data=!4m5!3m4!1s0x80d94dd683828885:0xf00e955757cbfda3!8m2!3d32.6126535!4d-117.0825571',
  instagramUrl: 'https://www.instagram.com/shampoochpetgrooming/',
  instagramHandle: '@shampoochpetgrooming',
  aboutCopy:
    "We offer high end grooming from experienced professionals. Each of our groomers have years of experience and know breed standard clips. We are attentive to every dog's needs and want to make them as comfortable as possible as we know every dog is different.",
  copyright: '© 2020 Shampooch. All rights reserved.',
  logoHeader: '/src/assets/images/shampooch/logo-header.png',
  logoFooter: '/src/assets/images/shampooch/logo-footer.png',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    src: '/src/assets/images/shampooch/testimonial-bg.jpg',
    alt: 'Relaxed golden dog after grooming session at Shampooch',
    label: 'San Diego Grooming',
    caption: 'Calm, attentive one-on-one grooming tailored to every dog.',
  },
  {
    id: 'slide-2',
    src: '/src/assets/images/shampooch/hero-grooming.jpg',
    alt: 'Fresh N Clean smiling terrier receiving careful scissor trim at Shampooch',
    label: 'Fresh & Clean',
    caption: 'Precision scissor styling and breed standard clips.',
  },
  {
    id: 'slide-3',
    src: '/src/assets/images/shampooch/about-salon.jpg',
    alt: 'Shampooch Pet Grooming Chula Vista reception lobby with signature teal walls and paw door',
    label: 'Chula Vista Salon',
    caption: 'Welcome to our welcoming studio at 1034 Broadway Ste. 101.',
  },
  {
    id: 'slide-4',
    src: '/src/assets/images/shampooch/service-featured.jpg',
    alt: 'Professional grooming shears displayed in front of illuminated paw emblem',
    label: 'Experienced Stylists',
    caption: 'Years of hands-on mastery in breed-specific styling.',
  },
  {
    id: 'slide-5',
    src: '/src/assets/images/shampooch/tour-featured.jpg',
    alt: 'Dog enjoying a gentle warm lather bath at Shampooch',
    label: 'Spa Bath & Care',
    caption: 'Gentle bath packages, dremel nails, and coat conditioning.',
  },
];

export const HOME_PILLARS = [
  {
    id: 'about',
    number: '01',
    title: 'About',
    description: 'Best Pet Grooming in San Diego.',
    cta: 'Learn More',
    href: '#about',
    image: '/src/assets/images/shampooch/about-featured.jpg',
    alt: 'Shampooch Pet Grooming storefront entrance at 1034 Broadway Ste. 101 in Chula Vista',
  },
  {
    id: 'services',
    number: '02',
    title: 'Service',
    description: 'A full list of Shampooch services.',
    cta: 'Learn More',
    href: '#services',
    image: '/src/assets/images/shampooch/service-featured.jpg',
    alt: 'Professional Japanese pet grooming shears at Shampooch',
  },
  {
    id: 'gallery',
    number: '03',
    title: 'Take a Tour',
    description: 'Have a look for happy dogs serviced by us!',
    cta: 'View Gallery',
    href: '#gallery',
    image: '/src/assets/images/shampooch/tour-featured.jpg',
    alt: 'Happy dog receiving a soapy hydro-bath from a Shampooch groomer',
  },
];

export const BUSINESS_HOURS: BusinessHour[] = [
  { day: 'Monday', dayIndex: 1, hours: 'Closed', isOpen: false },
  { day: 'Tuesday', dayIndex: 2, hours: '8:00 AM – 3:00 PM', isOpen: true },
  { day: 'Wednesday', dayIndex: 3, hours: '8:00 AM – 3:00 PM', isOpen: true },
  { day: 'Thursday', dayIndex: 4, hours: '8:00 AM – 3:00 PM', isOpen: true },
  { day: 'Friday', dayIndex: 5, hours: '8:00 AM – 3:00 PM', isOpen: true },
  { day: 'Saturday', dayIndex: 6, hours: '8:00 AM – 3:00 PM', isOpen: true },
  { day: 'Sunday', dayIndex: 0, hours: 'Closed', isOpen: false },
];

export const GROOM_PACKAGES: GroomPackage[] = [
  {
    id: 'basic-groom',
    number: '01',
    name: 'Basic Groom',
    startingPrice: 'Starting at $70 & up*',
    summary: 'Complete head-to-tail bath, brush, nail shaping, and breed standard haircut.',
    includes: [
      'Bath & Brush',
      'Dremel Nails',
      'Shave Sanitary',
      'Ear Cleaning',
      'Blow Dry',
      'Hair Cut',
      'Gland Expression',
    ],
    note: '*The price will go up based on temperament and coat condition.',
    tiers: [
      { label: 'Toy Breeds', weightRange: 'up to 12 lbs', price: 70 },
      { label: 'Small Breeds', weightRange: '13–20 lbs', price: 80 },
      { label: 'Medium Breeds', weightRange: '21–40 lbs', price: 90 },
      { label: 'Large Breeds', weightRange: '41–60 lbs', price: 100 },
      { label: 'X-Large Breeds', weightRange: '61–75 lbs', price: 120 },
      { label: 'XXL Breeds', weightRange: '75–100 lbs', price: 130 },
      { label: 'Giant Breeds', weightRange: 'Over 100 lbs', price: 140 },
    ],
  },
  {
    id: 'bath-package',
    number: '02',
    name: 'Bath Package',
    startingPrice: 'Starting at $40 & up*',
    summary: 'Deep cleansing bath, blow dry, de-shedding treatment, and nail & ear care.',
    includes: [
      'Bath & Brush',
      'Dremel Nails',
      'Blow Dry',
      'Ear Cleaning',
      'De-Shed',
      'Gland Expression',
    ],
    restriction: 'Small & Medium Dog Only',
    note: '*The price will go up based on temperament and coat condition.',
    tiers: [
      { label: 'Toy Breeds', weightRange: 'up to 12 lbs', price: 40 },
      { label: 'Small Breeds', weightRange: '13–20 lbs', price: 50 },
      { label: 'Medium Breeds', weightRange: '21–40 lbs', price: 60 },
      { label: 'Large Breeds', weightRange: '41–60 lbs', price: 70 },
      { label: 'X-Large Breeds', weightRange: '61–75 lbs', price: 80 },
      { label: 'XXL Breeds', weightRange: '75–100 lbs', price: 90 },
      { label: 'Giant Breeds', weightRange: 'Over 100 lbs', price: 100 },
    ],
  },
  {
    id: 'tidies',
    number: '03',
    name: 'Tidies',
    startingPrice: 'Starting at $50 & up*',
    summary: 'Between-groom refresher with bath, nails, and neat trim around face, feet, and sanitary.',
    includes: [
      'Bath & Brush',
      'Dremel Nails',
      'Blow Dry',
      'Ear Cleaning',
      'Gland Expression',
      'Trim around Face, Feet and Sanitary',
    ],
    note: '*The price will go up based on temperament and coat condition.',
    tiers: [
      { label: 'Toy Breeds', weightRange: 'up to 12 lbs', price: 55 },
      { label: 'Small Breeds', weightRange: '13–20 lbs', price: 60 },
      { label: 'Medium Breeds', weightRange: '21–40 lbs', price: 65 },
      { label: 'Large Breeds', weightRange: '41–60 lbs', price: 75 },
      { label: 'X-Large Breeds', weightRange: '61–75 lbs', price: 85 },
      { label: 'XXL Breeds', weightRange: '75–100 lbs', price: 100 },
      { label: 'Giant Breeds', weightRange: 'Over 100 lbs', price: 110 },
    ],
  },
];

export const OTHER_SERVICES: AlaCarteItem[] = [
  { id: 'nails-sm', name: 'Dremel Nails Small & Medium', priceLabel: '$12–15', numericPrice: 12 },
  { id: 'nails-lg', name: 'Dremel Nails Large', priceLabel: '$20', numericPrice: 20 },
  { id: 'gland', name: 'Gland Expression', priceLabel: '$10', numericPrice: 10 },
  { id: 'ear', name: 'Ear Cleaning', priceLabel: '$10', numericPrice: 10 },
  { id: 'teeth', name: 'Teeth Brushing', priceLabel: '$10', numericPrice: 10 },
  { id: 'blueberry', name: 'Blueberry Facial', priceLabel: '$10', numericPrice: 10 },
];

export const CATS_GROOM: CatServiceItem[] = [
  { id: 'cat-bath-short', name: 'Bath Short Hair', priceLabel: '$75 & up*' },
  { id: 'cat-bath-long', name: 'Bath Medium / Long Hair', priceLabel: '$85 & up*' },
  { id: 'cat-cut-short', name: 'Hair Cut — Short Hair', priceLabel: '$125 & up*' },
  { id: 'cat-cut-long', name: 'Hair Cut — Long Hair', priceLabel: '$135 & up*' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'g-01', src: '/src/assets/images/shampooch/gallery-01.jpg', alt: 'Freshly groomed dog portrait at Shampooch 01', caption: 'Fresh trim & fluffy finish' },
  { id: 'g-02', src: '/src/assets/images/shampooch/gallery-02.jpg', alt: 'Happy pup styled at Shampooch 02', caption: 'Breed standard scissoring' },
  { id: 'g-03', src: '/src/assets/images/shampooch/gallery-03.jpg', alt: 'Clean and styled dog at Shampooch 03', caption: 'Soft coat & tidy face' },
  { id: 'g-04', src: '/src/assets/images/shampooch/gallery-04.jpg', alt: 'Groomed dog smiling after bath 04', caption: 'Post-bath blow dry' },
  { id: 'g-05', src: '/src/assets/images/shampooch/gallery-05.jpg', alt: 'Puppy groomed by Shampooch team 05', caption: 'Gentle puppy first groom' },
  { id: 'g-06', src: '/src/assets/images/shampooch/gallery-06.jpg', alt: 'Well-groomed dog portrait 06', caption: 'Clean paws & rounded trim' },
  { id: 'g-07', src: '/src/assets/images/shampooch/gallery-07.jpg', alt: 'Happy dog client at Shampooch 07', caption: 'San Diego client favorite' },
  { id: 'g-08', src: '/src/assets/images/shampooch/gallery-08.jpg', alt: 'Styled dog looking fresh 08', caption: 'Attentive comfort-first care' },
  { id: 'g-09', src: '/src/assets/images/shampooch/gallery-09.jpg', alt: 'Freshly bathed and brushed dog 09', caption: 'Silky coat conditioning' },
  { id: 'g-10', src: '/src/assets/images/shampooch/gallery-10.jpg', alt: 'Adorable groomed dog at Shampooch 10', caption: 'Custom breed styling' },
  { id: 'g-11', src: '/src/assets/images/shampooch/gallery-11.jpg', alt: 'Happy dog after tidy service 11', caption: 'Face, feet & sanitary tidy' },
  { id: 'g-12', src: '/src/assets/images/shampooch/gallery-12.jpg', alt: 'Fluffy groomed pup 12', caption: 'Plush coat fluff dry' },
  { id: 'g-13', src: '/src/assets/images/shampooch/gallery-13.jpg', alt: 'Clean small breed dog 13', caption: 'Toy & small breed care' },
  { id: 'g-14', src: '/src/assets/images/shampooch/gallery-14.jpg', alt: 'Smiling dog on grooming table 14', caption: 'Calm salon atmosphere' },
  { id: 'g-15', src: '/src/assets/images/shampooch/gallery-15.jpg', alt: 'Freshly trimmed dog 15', caption: 'Clean lines & gentle finish' },
  { id: 'g-16', src: '/src/assets/images/shampooch/gallery-16.jpg', alt: 'Well-groomed companion dog 16', caption: 'Ready for pickup' },
  { id: 'g-17', src: '/src/assets/images/shampooch/gallery-17.jpg', alt: 'Dog portrait after Shampooch spa 17', caption: 'Blueberry facial & brush' },
  { id: 'g-18', src: '/src/assets/images/shampooch/gallery-18.jpg', alt: 'Happy groomed dog 18', caption: 'Tail-wagging results' },
  { id: 'g-19', src: '/src/assets/images/shampooch/gallery-19.jpg', alt: 'Shampooch groomed dog feature 19', caption: 'Chula Vista grooming studio' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote: '“Our puppy was well groomed, soft, and smelling wonderful!”',
    author: 'Gerald G.',
    context: 'Puppy Grooming Client · San Diego',
  },
  {
    id: 't-2',
    quote: '“Always friendly and attentive and they do wonderful work.”',
    author: 'Joshua B.',
    context: 'Returning Grooming Client · Chula Vista',
  },
];
