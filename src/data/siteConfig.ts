// Central site configuration — all editable values live here.
// Replace placeholder links/numbers with verified college information.

export const siteConfig = {
  name: 'ST. Lourdes Engineering College',
  shortName: 'SLEC',
  tagline: 'LEARN • INNOVATE • GROW • LEAD',
  tneaCode: '1243',
  established: '2009',
  founder: 'Ln. Dr. S. Peter',
  trust: 'Loordhu Ammal Educational Trust',
  address: {
    line1: 'ST. Lourdes Engineering College,',
    line2: 'Erandam Kattalai, Tharapakkam,',
    line3: 'Near Anagaputhur,',
    line4: 'Chennai – 600128, Tamil Nadu, India.',
  },
  emails: ['info@slec.edu.in'],
  phones: ['+91 818181 6735', '+91 81900 50400', '+91 81900 50600', '+91 81900 30500'],
  // External links — configurable placeholders. Replace with verified URLs.
  whatsapp: '', // e.g. 'https://wa.me/91XXXXXXXXXX'
  mapUrl: 'https://www.google.com/maps?ll=12.988451,80.122519&z=16&t=m&hl=en&gl=IN&mapclient=embed&cid=10062433920862023198',
  social: {
    facebook: 'https://facebook.com/yourpage',
    instagram: 'https://instagram.com/yourpage',
    linkedin: 'https://linkedin.com/company/yourpage',
    youtube: 'https://youtube.com/@yourchannel',
    twitter: 'https://twitter.com/yourpage',
  },
  year: '2026',
};

// Fixed hero text — stays the same while the slides change
export const heroContent = {
  eyebrow: 'LEARN • INNOVATE • GROW • LEAD',
  title: 'Experience Excellence in education.',
  description:
    'Discover a world of innovation, knowledge and opportunities at St. Lourdes Engineering College.',
};

// Slides hold only the background media
export const heroSlides = [
  { type: 'video', video: '/hero/home-video.mp4' },
  { type: 'image', image: '/hero/campus4.png' },
  {
    type: 'image',
    image:
      'https://images.pexels.com/photos/3861960/pexels-photo-3861960.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
  },
  {
    type: 'image',
    image:
      'https://images.pexels.com/photos/39192309/pexels-photo-39192309.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
  },
];