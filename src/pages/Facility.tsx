import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ElementType, MouseEvent, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  BookOpen,
  Building2,
  CheckCircle2,
  Coffee,
  Cpu,
  Droplets,
  FlaskConical,
  GraduationCap,
  Heart,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Users,
  Wifi,
} from 'lucide-react';

import PageHero from '@/components/PageHero';
import { useAdmissionModal } from '@/components/AdmissionModalContext';

/* =========================================================
   DATA — LIBRARY
   ========================================================= */

const libraryImage =
  'https://www.slec.edu.in/wp-content/themes/mietchennai/images/library.jpg';

const collections = [
  { icon: '📚', title: 'Acquisition Section', desc: 'Book requests and orders' },
  { icon: '⚙️', title: 'Technical Processing Section', desc: 'Cataloguing and database' },
  { icon: '🔄', title: 'Circulation Section', desc: 'Book issue and return' },
  { icon: '📰', title: 'Periodical Section', desc: 'Journals and magazines' },
  { icon: '💻', title: 'Digital Section', desc: 'E-Resources' },
  { icon: '📖', title: 'Reference Section', desc: 'Reference materials' },
];

const libraryFacilities = [
  { icon: '📚', title: 'Fully Automated', desc: 'ILMS (AutoLib)' },
  { icon: '📶', title: 'Wi-Fi', desc: 'Enabled' },
  { icon: '💻', title: 'E-Resources', desc: 'Digital Access' },
  { icon: '🖨️', title: 'Photocopying', desc: 'Facilities' },
  { icon: '📹', title: 'CCTV', desc: 'Surveillance' },
];

const timings: { heading?: string; name?: string; from?: string; to?: string }[] = [
  { heading: 'Working Days' },
  { name: 'Working Hours', from: '09:00 AM', to: '05:00 PM' },
  { name: 'Issue / Return', from: '09:00 AM', to: '05:00 PM' },
  { heading: 'Holidays' },
  { name: 'Working Hours', from: '09:00 AM', to: '04:00 PM' },
  { name: 'Issue / Return', from: '09:00 AM', to: '04:00 PM' },
];

const resources: { title: string; subtitle: string; links: string[][] }[] = [
  {
    title: 'E-Journals',
    subtitle: 'Online journals and research publications',
    links: [
      ['Springer – Open Access E-Journals', 'https://link.springer.com/'],
      ['ProQuest', 'https://www.proquest.com/'],
      ['J-Gate', 'https://jgateplus.com/'],
    ],
  },
  {
    title: 'E-Books',
    subtitle: 'Digital books and academic reading materials',
    links: [['EBSCO E-Book Collection', 'https://search.ebscohost.com/']],
  },
  {
    title: 'E-Databases',
    subtitle: 'Digital learning platforms and databases',
    links: [
      ['DELNET', ''],
      ['National Digital Library of India (NDLI)', 'https://ndl.iitkgp.ac.in/'],
      ['NPTEL', 'https://nptel.ac.in/'],
      ['Swayam Prabha', ''],
      ['eGyanKosh', 'http://egyankosh.ac.in/'],
      ['ePathshala', 'https://epathshala.nic.in/'],
      ['e-PG Pathshala', 'http://epgp.inflibnet.ac.in/'],
    ],
  },
  {
    title: 'E-Theses',
    subtitle: 'Research theses and dissertations',
    links: [
      ['DART Europe E-Theses Portal', 'http://www.dart-europe.eu/basic-search.php'],
      ['British Library EThOS', 'https://ethos.bl.uk/Home.do'],
      ['Durham E-Theses', 'http://etheses.dur.ac.uk/view/departments/'],
      ['MIT Theses', 'http://dspace.mit.edu/handle/1721.1/7582'],
    ],
  },
  {
    title: 'E-Patents',
    subtitle: 'Patent search and intellectual property resources',
    links: [
      ['Indian Patent Search (IPAIRS)', 'https://ipindiaservices.gov.in/publicsearch'],
      ['Free Patents Online', 'http://www.freepatentsonline.com/'],
      ['Google Patents', 'https://patents.google.com/'],
    ],
  },
  {
    title: 'Open Access Institutional Repositories',
    subtitle: 'Open academic journals and institutional research',
    links: [
      ['Indian Journals', 'http://www.indianjournals.com/ijor.aspx'],
      ['Journal of Engineering and Technology', 'http://www.onlinejet.net/'],
      ['The Journal of Engineering (JoE)', 'http://digital-library.theiet.org/content/journals/joe/'],
      ['NIT Rourkela', 'http://dspace.nitrkl.ac.in/dspace/'],
    ],
  },
  {
    title: 'Plagiarism Detection Software',
    subtitle: 'Tools for checking originality in academic work',
    links: [
      ['Plagiarism Software', 'https://www.plagiarismsoftware.net/'],
      ['Plagiarism Detector', 'https://plagiarismdetector.net/'],
      ['Small SEO Tools', 'https://smallseotools.com/plagiarism-checker/'],
      ['Grammarly Plagiarism Checker', 'https://www.grammarly.com/plagiarism-checker'],
    ],
  },
];

const usefulLinks: { title: string; links: string[][] }[] = [
  {
    title: 'Higher Education',
    links: [
      ['UGC', 'https://www.ugc.ac.in/'],
      ['Dept of Higher Education (GOI)', 'https://www.education.gov.in/en/higher_education'],
      ['AICTE', 'https://www.aicte-india.org/'],
      ['DOTE', 'http://www.tndte.gov.in/site/'],
      ['Anna University Chennai', 'https://www.annauniv.edu/'],
    ],
  },
  { title: 'Results', links: [['Anna University', 'https://www.annauniv.edu/']] },
  {
    title: 'Jobs',
    links: [
      ['Employment News', 'http://www.employmentnews.gov.in/'],
      ['Career 360.com', 'https://www.careers360.com/'],
      ['Naukri.com', 'https://www.naukri.com/'],
      ['TimeJobs.in', 'https://www.timesjobs.com/'],
      ['Careerjet.co.in', 'https://www.careerjet.co.in/'],
    ],
  },
  {
    title: 'Search Engines',
    links: [
      ['Google', 'https://www.google.com/'],
      ['Yahoo', 'https://www.yahoo.com/'],
      ['MSN', 'https://www.msn.com/'],
      ['ALTAVISTA', ''],
    ],
  },
];

/* =========================================================
   DATA — LABS
   ========================================================= */

interface LabItem {
  label: string;
  image: string;
  heading: string;
  paragraphs: string[];
  highlights: string[];
}

const computerLabs: LabItem[] = [
  {
    label: 'Computer Lab',
    image: '/facilites/computerlab.png',
    heading: 'Modern Computing Labs for Hands-On Learning',
    paragraphs: [
      'Our computer laboratories are designed to give every student practical, hands-on experience. The labs are equipped with modern systems, high-speed internet and the latest software needed for the curriculum.',
      'Students can practise programming, design, simulation and project work under the guidance of experienced faculty and lab technicians.',
    ],
    highlights: [
      'Modern desktop systems',
      'High-speed internet connectivity',
      'Latest software and development tools',
      'Guided practical sessions by faculty',
      'Comfortable and well-ventilated lab space',
    ],
  },
];

const scienceLabs: LabItem[] = [
  {
    label: 'Chemistry Lab',
    image: '/facilites/chemistrylab.png',
    heading: 'Chemistry Laboratory',
    paragraphs: [
      'The Chemistry Laboratory gives first-year engineering students practical exposure to the principles they study in class. Experiments are carried out in a safe, well-organised environment under faculty supervision.',
      'Students learn accurate measurement, observation and analysis through experiments that support the Anna University curriculum.',
    ],
    highlights: [
      'Well-arranged working benches with water and drainage facilities',
      'Glassware, chemicals and analytical instruments for all prescribed experiments',
      'Fume hood and ventilation for safe handling of chemicals',
      'Safety equipment such as first-aid kit and fire extinguisher',
      'Experiments in volumetric analysis, water quality and instrumental methods',
      'Regular supervision by qualified faculty and lab assistants',
    ],
  },
  {
    label: 'Physics Lab',
    image: '/facilites/physicslab.png',
    heading: 'Physics Laboratory',
    paragraphs: [
      'The Physics Laboratory helps students verify and understand fundamental concepts such as optics, properties of matter, electricity and thermal physics through hands-on experiments.',
      'Each experiment is set up so that students can take readings, analyse results and write clear lab records on their own, guided by faculty.',
    ],
    highlights: [
      'Spacious lab with individual experiment stations',
      'Instruments for optics, mechanics, electricity and thermal experiments',
      'Spectrometer, travelling microscope, laser and meter-bridge setups',
      'Calibrated measuring instruments for accurate readings',
      'Experiments aligned with the university syllabus',
      'Faculty guidance and lab support during every session',
    ],
  },
];

/* =========================================================
   DATA — HOSTEL
   ========================================================= */

const hostelOverview = [
  {
    icon: ShieldCheck,
    title: 'Safe Environment',
    text: 'A supervised residential atmosphere with appropriate security and student care arrangements.',
  },
  {
    icon: Heart,
    title: 'Home-like Comfort',
    text: 'A welcoming living environment that helps students feel comfortable and connected.',
  },
  {
    icon: GraduationCap,
    title: 'Academic Support',
    text: 'A peaceful atmosphere that encourages concentration, learning and personal growth.',
  },
];

const hostels = [
  {
    title: 'Boys Hostel',
    image:
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=85',
    alt: 'Boys hostel accommodation',
    text: 'The boys hostel provides a comfortable and student-friendly residential environment. It is designed to support students in balancing their academic responsibilities and daily life through convenient accommodation and essential residential facilities.',
    items: [
      [BedDouble, 'Comfortable accommodation'],
      [ShieldCheck, 'Supervised environment'],
      [BookOpen, 'Study-friendly atmosphere'],
      [UtensilsCrossed, 'Mess and dining facilities'],
      [Droplets, 'Drinking water facilities'],
      [Wifi, 'Connectivity facilities'],
    ] as [ElementType, string][],
  },
  {
    title: 'Girls Hostel',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85',
    alt: 'Girls hostel accommodation',
    text: 'The girls hostel offers a comfortable and supportive residential atmosphere where students can focus on their education and personal growth. Dedicated residential arrangements and appropriate supervision help create a secure and welcoming living environment.',
    items: [
      [BedDouble, 'Comfortable accommodation'],
      [ShieldCheck, 'Security and supervision'],
      [BookOpen, 'Peaceful study environment'],
      [UtensilsCrossed, 'Mess and dining facilities'],
      [Droplets, 'Drinking water facilities'],
      [Wifi, 'Connectivity facilities'],
    ] as [ElementType, string][],
  },
];

const diningPoints = [
  {
    icon: UtensilsCrossed,
    title: 'Nutritious Food',
    text: 'Food arrangements focused on balanced and satisfying everyday meals.',
  },
  {
    icon: Sparkles,
    title: 'Clean Dining Environment',
    text: 'Emphasis on cleanliness and proper dining area maintenance.',
  },
  {
    icon: Coffee,
    title: 'Daily Meal Arrangements',
    text: 'Dining arrangements to support students throughout their residential routine.',
  },
  {
    icon: Users,
    title: 'Comfortable Dining Space',
    text: 'A welcoming place for students to enjoy their meals together.',
  },
];

const amenities = [
  {
    icon: ShieldCheck,
    title: 'Safety & Security',
    text: 'A supervised residential environment with appropriate safety and security arrangements.',
  },
  {
    icon: Wifi,
    title: 'Connectivity',
    text: "Connectivity facilities to support students' academic and communication needs.",
  },
  {
    icon: BookOpen,
    title: 'Study Environment',
    text: 'A peaceful atmosphere that encourages academic focus and independent learning.',
  },
  {
    icon: Droplets,
    title: 'Drinking Water',
    text: "Drinking water arrangements to support students' everyday needs.",
  },
  {
    icon: UtensilsCrossed,
    title: 'Dining Facilities',
    text: 'Convenient dining arrangements with an emphasis on hygiene and food quality.',
  },
  {
    icon: Heart,
    title: 'Student Well-being',
    text: 'A supportive residential atmosphere that encourages comfort, care and community.',
  },
];

const jumpLinks = [
  { id: 'library', label: 'Library', icon: BookOpen },
  { id: 'hostel', label: 'Hostel', icon: Building2 },
  { id: 'computer-labs', label: 'Computer Labs', icon: Cpu },
  { id: 'science-labs', label: 'Science Laboratories', icon: FlaskConical },
];

/* =========================================================
   SMALL HELPERS
   ========================================================= */

type Dir = 'left' | 'right' | 'up';

// Wrapper that does the scroll-reveal. Hover effects live on the inner
// element, so the two transforms never clash.
function Reveal({
  dir = 'up',
  delay = 0,
  className = '',
  children,
}: {
  dir?: Dir;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={className}
      data-reveal={dir}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="fc-head">
      <Reveal dir="up">
        <p className="fc-eyebrow">{eyebrow}</p>
        <h2 className="fc-title">{title}</h2>
        <div className="fc-line" />
      </Reveal>
      <Reveal dir="up" delay={120}>
        <p className="fc-desc">{text}</p>
      </Reveal>
    </div>
  );
}

function SubHead({ title }: { title: string }) {
  return (
    <Reveal dir="up" className="fc-subhead">
      <span />
      <h3>{title}</h3>
      <span />
    </Reveal>
  );
}

function LabBlock({
  lab,
  reverse,
  eyebrow,
}: {
  lab: LabItem;
  reverse?: boolean;
  eyebrow: string;
}) {
  return (
    <div className={`fc-split ${reverse ? 'rev' : ''}`}>
      <Reveal dir={reverse ? 'right' : 'left'} className="fc-split-img">
        <div className="fc-photo">
          <img src={lab.image} alt={lab.label} loading="lazy" />
          <div className="fc-photo-shade" />
          <span className="fc-photo-tag">{lab.label}</span>
        </div>
      </Reveal>

      <Reveal dir={reverse ? 'left' : 'right'} delay={120} className="fc-split-text">
        <div className="fc-card fc-lab-card">
          <p className="fc-eyebrow">{eyebrow}</p>
          <h3 className="fc-lab-title">{lab.heading}</h3>
          <div className="fc-line left" />

          {lab.paragraphs.map((p) => (
            <p key={p} className="fc-text">
              {p}
            </p>
          ))}

          <ul className="fc-checks">
            {lab.highlights.map((h) => (
              <li key={h}>
                <CheckCircle2 size={17} strokeWidth={2} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}

/* =========================================================
   STYLES
   ========================================================= */

const css = `
  .fc-page {
    --maroon: #5A1427;
    --maroon-dark: #3A0C19;
    --gold: #C9A24A;
    --gold-light: #F0D88F;
    --cream: #FBF7F2;
    --ink: #2A1A1D;
    --muted: #5E4E50;
    --line: #E8DCC8;
    --serif: 'Playfair Display', Georgia, 'Times New Roman', serif;
    background: var(--cream);
    color: var(--ink);
    overflow-x: clip;
  }
  .fc-page *, .fc-page *::before, .fc-page *::after { box-sizing: border-box; }
  .fc-page h1, .fc-page h2, .fc-page h3, .fc-page h4, .fc-page p, .fc-page ul { margin: 0; padding: 0; }

  .fc-wrap { width: 100%; max-width: 1200px; margin: 0 auto; padding-inline: 24px; }
  .fc-sec { padding-block: 85px; scroll-margin-top: 70px; }
  .fc-sec.alt { background: #fff; }

  /* ---------- Scroll reveal (replays on every scroll) ---------- */
  .fc-page [data-reveal] {
    opacity: 0;
    will-change: opacity, transform;
    transition: opacity .9s ease, transform 1s cubic-bezier(.2, .7, .2, 1);
    transition-delay: var(--d, 0ms);
  }
  .fc-page [data-reveal="left"]  { transform: translateX(-90px); }
  .fc-page [data-reveal="right"] { transform: translateX(90px); }
  .fc-page [data-reveal="up"]    { transform: translateY(40px); transition-duration: 1.1s; }
  .fc-page [data-reveal].is-visible { opacity: 1; transform: none; }
  .fc-h100 { height: 100%; }

  /* ---------- Jump navigation ---------- */
  .fc-jump { background: #fff; border-bottom: 1px solid var(--line); padding: 18px 0; }
  .fc-jump-list { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
  .fc-jump a {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 20px; border-radius: 999px;
    border: 1px solid var(--line); background: var(--cream);
    color: var(--maroon); font-size: 13px; font-weight: 700; text-decoration: none;
    transition: transform .3s ease, background .3s ease, color .3s ease, box-shadow .3s ease, border-color .3s ease;
  }
  .fc-jump a:hover {
    transform: translateY(-3px); background: var(--maroon); color: var(--gold-light);
    border-color: var(--maroon); box-shadow: 0 8px 18px rgba(90, 20, 39, .22);
  }

  /* ---------- Headings ---------- */
  .fc-head { text-align: center; max-width: 780px; margin: 0 auto 50px; }
  .fc-eyebrow { color: #98752E; font-size: 12px; font-weight: 800; letter-spacing: .22em; text-transform: uppercase; }
  .fc-title { margin-top: 12px; color: var(--maroon); font-family: var(--serif); font-size: clamp(28px, 4vw, 40px); font-weight: 700; line-height: 1.2; }
  .fc-line { width: 80px; height: 1px; margin: 16px auto 0; background: linear-gradient(to right, transparent, var(--gold), transparent); }
  .fc-line.left { margin-left: 0; background: linear-gradient(to right, var(--gold), transparent); }
  .fc-desc { margin-top: 16px; color: var(--muted); font-size: 15px; line-height: 1.9; }

  .fc-subhead { display: flex; align-items: center; gap: 16px; margin: 64px 0 28px; }
  .fc-subhead:first-child { margin-top: 0; }
  .fc-subhead span { flex: 1; height: 1px; background: linear-gradient(to right, transparent, var(--gold)); }
  .fc-subhead span:last-child { background: linear-gradient(to left, transparent, var(--gold)); }
  .fc-subhead h3 { color: var(--maroon); font-family: var(--serif); font-size: clamp(21px, 3vw, 28px); text-align: center; }

  .fc-text { margin-top: 14px; color: var(--ink); font-size: 14px; line-height: 1.85; text-align: justify; }

  /* ---------- Shared card + hover ---------- */
  .fc-card {
    position: relative; height: 100%; overflow: hidden;
    padding: 26px; border: 1px solid var(--line); border-radius: 16px;
    background: #fff; box-shadow: 0 4px 16px rgba(58, 12, 25, .05);
    transition: transform .4s cubic-bezier(.2, .7, .2, 1), box-shadow .4s ease, border-color .4s ease;
  }
  .fc-card::after {
    content: ""; position: absolute; left: 0; bottom: 0; width: 100%; height: 3px;
    background: linear-gradient(90deg, #d8b54c, #f3d98b, #d8b54c);
    transform: scaleX(0); transform-origin: left; transition: transform .45s ease;
  }
  .fc-card:hover { transform: translateY(-8px); border-color: var(--gold); box-shadow: 0 20px 40px rgba(58, 12, 25, .14); }
  .fc-card:hover::after { transform: scaleX(1); }
  .fc-card.cream { background: var(--cream); }

  .fc-ic {
    display: flex; width: 56px; height: 56px; align-items: center; justify-content: center;
    border-radius: 16px; background: var(--maroon); color: var(--gold-light);
    transition: transform .4s ease, background .3s ease, color .3s ease, box-shadow .3s ease;
  }
  .fc-card:hover .fc-ic { transform: rotate(-8deg) scale(1.1); background: var(--gold); color: var(--maroon); box-shadow: 0 8px 18px rgba(0, 0, 0, .2); }
  .fc-card h3 { color: var(--maroon); font-family: var(--serif); font-size: 20px; }
  .fc-card p.fc-card-text { margin-top: 10px; color: var(--muted); font-size: 14px; line-height: 1.8; }

  .fc-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .fc-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; }

  /* ---------- Buttons ---------- */
  .fc-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 10px;
    padding: 14px 26px; border-radius: 999px; border: 1px solid transparent;
    font-size: 14px; font-weight: 700; text-decoration: none; cursor: pointer;
    transition: transform .3s ease, background .3s ease, color .3s ease, box-shadow .3s ease;
  }
  .fc-btn svg { transition: transform .3s ease; }
  .fc-btn:hover { transform: translateY(-4px); box-shadow: 0 10px 22px rgba(0, 0, 0, .2); }
  .fc-btn:hover svg { transform: translateX(5px); }
  .fc-btn.maroon { background: var(--maroon); color: #fff; }
  .fc-btn.maroon:hover { background: var(--gold); color: var(--maroon-dark); }
  .fc-btn.outline { border-color: var(--maroon); color: var(--maroon); background: transparent; }
  .fc-btn.outline:hover { background: var(--maroon); color: var(--gold-light); }
  .fc-btn.dark { background: var(--maroon-dark); color: #fff; }
  .fc-btn.dark:hover { background: #fff; color: var(--maroon-dark); }

  /* ---------- Photo (zoom on hover) ---------- */
  .fc-photo {
    position: relative; height: 100%; min-height: 320px; overflow: hidden;
    border: 2px solid rgba(201, 162, 74, .55); border-radius: 22px;
    box-shadow: 0 16px 40px rgba(58, 12, 25, .15);
    transition: box-shadow .4s ease, border-color .4s ease;
  }
  .fc-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .8s ease; }
  .fc-photo:hover img { transform: scale(1.07); }
  .fc-photo:hover { border-color: var(--gold); box-shadow: 0 26px 55px rgba(58, 12, 25, .25); }
  .fc-photo-shade { position: absolute; inset: 0; background: linear-gradient(to top, rgba(58, 12, 25, .65), transparent 55%); }
  .fc-photo-tag {
    position: absolute; left: 18px; bottom: 16px; padding: 7px 16px; border-radius: 999px;
    background: var(--maroon); color: var(--gold-light); font-size: 12px; font-weight: 700; letter-spacing: .05em;
  }

  /* ---------- Image / text split (labs, dining, hostel intro) ---------- */
  .fc-split { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: stretch; margin-bottom: 48px; }
  .fc-split:last-child { margin-bottom: 0; }
  .fc-lab-title { margin-top: 10px; color: var(--maroon); font-family: var(--serif); font-size: clamp(22px, 3vw, 30px); line-height: 1.25; }
  .fc-checks { list-style: none; margin-top: 20px !important; display: grid; gap: 11px; }
  .fc-checks li { display: flex; align-items: flex-start; gap: 10px; color: var(--ink); font-size: 14px; line-height: 1.6; transition: transform .3s ease; }
  .fc-checks li:hover { transform: translateX(6px); }
  .fc-checks svg { flex-shrink: 0; margin-top: 3px; color: var(--gold); }
  .fc-lab-card { padding: 34px; }

  /* ---------- LIBRARY ---------- */
  .fc-banner {
    position: relative; overflow: hidden; border-radius: 24px; min-height: 340px;
    display: flex; align-items: center; background: var(--maroon);
  }
  .fc-banner img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 1.2s ease; }
  .fc-banner:hover img { transform: scale(1.05); }
  .fc-banner::after {
    content: ""; position: absolute; inset: 0;
    background: linear-gradient(90deg, rgba(72, 18, 37, .96) 0%, rgba(100, 28, 50, .85) 50%, rgba(100, 28, 50, .45) 100%);
  }
  .fc-banner-body { position: relative; z-index: 2; padding: 48px; color: #fff; }
  .fc-banner-eyebrow { display: flex; align-items: center; gap: 14px; color: var(--gold-light); font-size: 13px; font-weight: 700; letter-spacing: .3em; }
  .fc-banner-eyebrow i { display: block; width: 38px; height: 2px; background: var(--gold); }
  .fc-banner h3 { margin-top: 14px; color: #fff; font-family: var(--serif); font-size: clamp(28px, 4.5vw, 50px); line-height: 1.15; }
  .fc-banner h3 span { display: block; color: var(--gold-light); }
  .fc-banner p { margin-top: 16px; max-width: 560px; color: #fff5e8; font-size: 17px; line-height: 1.8; }

  .fc-lib-about { display: grid; grid-template-columns: .9fr 1.3fr; gap: 36px; margin-top: 48px; align-items: start; }
  .fc-lib-left { display: grid; gap: 28px; }
  .fc-lib-img { position: relative; }
  .fc-lib-img .fc-photo { min-height: 270px; }
  .fc-corner { position: absolute; bottom: -9px; left: -9px; z-index: 2; width: 62px; height: 62px; border-left: 4px solid var(--gold); border-bottom: 4px solid var(--gold); border-radius: 0 0 0 14px; pointer-events: none; }
  .fc-small { color: #98752E; font-size: 11px; font-weight: 800; letter-spacing: .2em; }
  .fc-lib-text h3 { margin-top: 8px; color: var(--maroon); font-family: var(--serif); font-size: 30px; }
  .fc-lib-text .fc-text:first-of-type { margin-top: 18px; }

  .fc-timings { border: 1px solid var(--gold); border-radius: 14px; overflow: hidden; background: #FFFAF2; transition: transform .4s ease, box-shadow .4s ease; }
  .fc-timings:hover { transform: translateY(-6px); box-shadow: 0 18px 36px rgba(58, 12, 25, .14); }
  .fc-timings-head { display: flex; align-items: center; gap: 12px; padding: 15px 18px; background: var(--maroon); color: #fff; }
  .fc-timings-head span { color: var(--gold-light); font-size: 26px; }
  .fc-timings-head h4 { font-family: var(--serif); font-size: 20px; }
  .fc-t-heading { padding: 9px 14px; background: #F0DFC0; color: var(--maroon-dark); font-size: 13px; font-weight: 700; }
  .fc-t-row { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 6px; padding: 10px 14px; border-bottom: 1px solid #EADFCF; font-size: 12px; }

  .fc-strip {
    margin-top: 56px; padding: 26px 22px; border-radius: 18px; color: #fff;
    background: linear-gradient(115deg, var(--maroon-dark), var(--maroon), #761F3C);
    display: grid; grid-template-columns: 1.2fr repeat(5, 1fr); align-items: center;
    box-shadow: 0 10px 28px rgba(90, 20, 39, .18);
  }
  .fc-strip-title { display: flex; align-items: center; gap: 12px; padding-right: 14px; border-right: 1px solid var(--gold); }
  .fc-strip-title span { color: var(--gold-light); font-size: 32px; }
  .fc-strip-title h3 { font-family: var(--serif); font-size: 21px; line-height: 1.3; color: #fff; }
  .fc-strip-item { padding: 8px 10px; text-align: center; border-right: 1px solid rgba(201, 162, 74, .6); transition: transform .35s ease; }
  .fc-strip-item:last-child { border-right: none; }
  .fc-strip-item:hover { transform: translateY(-6px); }
  .fc-strip-item .e { display: block; margin-bottom: 7px; font-size: 27px; transition: transform .4s ease; }
  .fc-strip-item:hover .e { transform: scale(1.25) rotate(-6deg); }
  .fc-strip-item h4 { color: #fff; font-size: 13px; }
  .fc-strip-item p { margin-top: 4px; color: #F3DFB6; font-size: 11px; }

  .fc-col-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 16px; }
  .fc-col-card { text-align: center; padding: 24px 14px; }
  .fc-col-card .e {
    width: 52px; height: 52px; margin: 0 auto 14px; border-radius: 50%;
    display: grid; place-items: center; background: var(--maroon); font-size: 23px;
    transition: transform .4s ease, background .3s ease;
  }
  .fc-col-card:hover .e { transform: rotate(8deg) scale(1.12); background: var(--gold); }
  .fc-col-card h3 { font-size: 16px; line-height: 1.4; }
  .fc-col-card p { margin-top: 8px; color: var(--muted); font-size: 12px; line-height: 1.5; }

  .fc-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; align-items: start; }
  .fc-panel { border: 1px solid #E4C18A; border-radius: 14px; overflow: hidden; background: #FFFAF2; transition: box-shadow .4s ease, transform .4s ease; }
  .fc-panel:hover { box-shadow: 0 18px 38px rgba(58, 12, 25, .13); transform: translateY(-5px); }
  .fc-panel-head { display: flex; align-items: center; gap: 12px; padding: 14px 20px; background: var(--maroon); color: #fff; }
  .fc-panel-head span { color: var(--gold-light); font-size: 25px; }
  .fc-panel-head h3 { color: #fff; font-family: var(--serif); font-size: 21px; font-weight: 600; }
  .fc-books { display: grid; grid-template-columns: 1fr 110px; }
  .fc-books-text { padding: 22px; }
  .fc-books-text > p { font-size: 14px; line-height: 1.75; }
  .fc-books-text ul { list-style: none; margin-top: 16px; }
  .fc-books-text li { position: relative; padding: 6px 0 6px 28px; font-size: 13px; line-height: 1.6; }
  .fc-books-text li::before {
    content: "✓"; position: absolute; left: 0; top: 6px; width: 18px; height: 18px; display: grid; place-items: center;
    border-radius: 50%; background: var(--gold); color: var(--maroon-dark); font-size: 11px; font-weight: 700;
  }
  .fc-books-deco { display: flex; align-items: center; justify-content: center; background: linear-gradient(90deg, transparent, #F3E5CF); font-size: 64px; }
  .fc-intro { padding: 14px 18px; border-bottom: 1px solid #EADBC8; color: #59464A; font-size: 13px; }

  .fc-acc { border-bottom: 1px solid #EADBC8; }
  .fc-acc:last-child { border-bottom: none; }
  .fc-acc-btn {
    display: flex; width: 100%; align-items: center; gap: 12px; padding: 13px 16px;
    border: none; background: transparent; color: var(--maroon-dark); text-align: left; cursor: pointer; font-family: inherit;
    transition: background .3s ease;
  }
  .fc-acc-btn:hover, .fc-acc.open .fc-acc-btn { background: #F2E5D2; }
  .fc-acc-icon { width: 25px; height: 25px; flex-shrink: 0; display: grid; place-items: center; border-radius: 50%; background: var(--maroon); color: var(--gold-light); font-size: 17px; }
  .fc-acc-title { flex: 1; font-size: 14px; font-weight: 700; }
  .fc-acc-title small { display: block; margin-top: 3px; color: #806B64; font-size: 11px; font-weight: 400; }
  .fc-acc-panel { padding: 4px 20px 16px 55px; animation: fcOpen .35s ease both; }
  .fc-acc-panel[hidden] { display: none; }
  .fc-acc-panel ul { list-style: none; }
  .fc-acc-panel li { padding: 7px 0; border-bottom: 1px dashed #E6D5BD; font-size: 13px; }
  .fc-acc-panel li:last-child { border: none; }
  .fc-acc-panel a, .fc-unlinked { display: flex; justify-content: space-between; gap: 10px; color: var(--maroon); text-decoration: none; transition: color .25s ease, padding .25s ease; }
  .fc-acc-panel a:hover { color: #B17A2B; padding-left: 6px; }
  @keyframes fcOpen { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }

  .fc-useful-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 24px; padding: 24px; }
  .fc-useful-col h4 { margin-bottom: 12px; color: var(--maroon); font-size: 15px; font-weight: 700; }
  .fc-useful-col ul { list-style: none; }
  .fc-useful-col li { position: relative; margin-bottom: 9px; padding-left: 15px; font-size: 12px; }
  .fc-useful-col li::before { content: "›"; position: absolute; left: 0; top: -3px; color: #A82945; font-size: 18px; font-weight: 700; }
  .fc-useful-col a, .fc-useful-col span { color: var(--ink); text-decoration: none; transition: color .25s ease, padding .25s ease; }
  .fc-useful-col a:hover { color: #A82945; padding-left: 5px; }
  .fc-motto {
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 22px 14px;
    border-radius: 18px; background: var(--maroon); color: var(--gold-light); text-align: center;
    font-family: var(--serif); font-size: 18px; font-style: italic;
  }
  .fc-motto div { font-size: 36px; font-style: normal; }
  .fc-quote { margin-top: 48px; padding: 32px 16px; border-top: 2px solid var(--gold); border-radius: 16px; color: #fff; text-align: center; background: linear-gradient(110deg, var(--maroon-dark), var(--maroon)); }
  .fc-quote > span { color: var(--gold-light); font-family: var(--serif); font-size: 46px; line-height: .8; }
  .fc-quote p { margin: 6px 0 10px; font-family: var(--serif); font-size: clamp(16px, 2.2vw, 20px); }
  .fc-quote small { color: var(--gold-light); font-size: 10px; letter-spacing: .3em; }

  /* ---------- HOSTEL ---------- */
  .fc-hostel-hero { display: grid; grid-template-columns: 1.05fr .95fr; gap: 50px; align-items: center; }
  .fc-hostel-hero h3 { margin-top: 14px; color: var(--maroon); font-family: var(--serif); font-size: clamp(30px, 4.4vw, 52px); line-height: 1.12; }
  .fc-hostel-hero h3 span { display: block; color: var(--gold); }
  .fc-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 28px; }
  .fc-photo.tall { min-height: 380px; }

  .fc-over { text-align: center; }
  .fc-over .fc-ic { margin: 0 auto 18px; width: 64px; height: 64px; }

  .fc-hostel-card { padding: 0; }
  .fc-hostel-img { height: 260px; overflow: hidden; }
  .fc-hostel-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s ease; }
  .fc-hostel-card:hover .fc-hostel-img img { transform: scale(1.08); }
  .fc-hostel-body { padding: 28px; }
  .fc-hostel-body h3 { margin-top: 8px; font-size: 28px; }
  .fc-fac-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-top: 24px; padding-top: 22px; border-top: 1px solid var(--line); }
  .fc-fac-item { display: flex; align-items: flex-start; gap: 10px; font-size: 13px; line-height: 1.6; transition: transform .3s ease; }
  .fc-fac-item:hover { transform: translateX(5px); }
  .fc-fac-item svg { flex-shrink: 0; margin-top: 2px; color: #98752E; }

  .fc-dining-points { display: grid; gap: 14px; margin-top: 26px; }
  .fc-dpoint { display: flex; align-items: flex-start; gap: 15px; padding: 15px; border-radius: 14px; background: var(--cream); transition: transform .3s ease, background .3s ease, box-shadow .3s ease; }
  .fc-dpoint:hover { transform: translateX(10px); background: #F5EBD8; box-shadow: 0 8px 20px rgba(58, 12, 25, .08); }
  .fc-dpoint .ic { display: flex; width: 44px; height: 44px; flex-shrink: 0; align-items: center; justify-content: center; border-radius: 12px; background: var(--maroon); color: var(--gold-light); transition: transform .3s ease; }
  .fc-dpoint:hover .ic { transform: rotate(-8deg) scale(1.1); }
  .fc-dpoint h4 { color: var(--maroon); font-size: 15px; font-weight: 700; }
  .fc-dpoint p { margin-top: 4px; color: var(--muted); font-size: 13px; line-height: 1.7; }

  .fc-cta { margin-top: 64px; padding: 56px 24px; border-radius: 24px; background: var(--gold); text-align: center; transition: transform .4s ease, box-shadow .4s ease; }
  .fc-cta:hover { transform: translateY(-5px); box-shadow: 0 22px 44px rgba(90, 20, 39, .2); }
  .fc-cta h3 { margin-top: 10px; color: var(--maroon-dark); font-family: var(--serif); font-size: clamp(26px, 3.6vw, 38px); }
  .fc-cta p.t { max-width: 640px; margin: 16px auto 26px; color: #56321C; font-size: 15px; line-height: 1.8; }
  .fc-cta .fc-eyebrow { color: #5A3A12; }

  /* ---------- RESPONSIVE ---------- */
  @media (max-width: 1000px) {
    .fc-grid-3 { grid-template-columns: repeat(2, 1fr); }
    .fc-lib-about { grid-template-columns: 1fr; }
    .fc-info-grid { grid-template-columns: 1fr; }
    .fc-strip { grid-template-columns: repeat(3, 1fr); row-gap: 14px; }
    .fc-strip-title { grid-column: 1 / -1; justify-content: center; border-right: none; border-bottom: 1px solid var(--gold); padding: 0 0 14px; }
    .fc-strip-item { border-right: none; }
  }
  @media (max-width: 900px) {
    .fc-split, .fc-hostel-hero, .fc-grid-2 { grid-template-columns: 1fr; gap: 28px; }
    .fc-photo { min-height: 260px; }
    .fc-photo.tall { min-height: 280px; }
  }
  @media (min-width: 901px) {
    .fc-split.rev .fc-split-img { order: 2; }
  }
  @media (max-width: 640px) {
    .fc-sec { padding-block: 60px; }
    .fc-wrap { padding-inline: 18px; }
    .fc-grid-3 { grid-template-columns: 1fr; }
    .fc-banner-body { padding: 32px 24px; }
    .fc-banner p { font-size: 15px; }
    .fc-strip { grid-template-columns: repeat(2, 1fr); padding: 20px 12px; }
    .fc-books { grid-template-columns: 1fr 80px; }
    .fc-books-deco { font-size: 44px; }
    .fc-fac-list { grid-template-columns: 1fr; }
    .fc-hostel-img { height: 220px; }
    .fc-hostel-body, .fc-lab-card { padding: 22px; }
    .fc-acc-panel { padding-left: 44px; }
    .fc-subhead { margin: 48px 0 22px; gap: 10px; }
    .fc-jump a { padding: 9px 15px; font-size: 12px; }
    .fc-page [data-reveal="left"]  { transform: translateX(-40px); }
    .fc-page [data-reveal="right"] { transform: translateX(40px); }
    .fc-page [data-reveal="up"]    { transform: translateY(28px); }
  }
  @media (max-width: 380px) {
    .fc-strip { grid-template-columns: 1fr; }
    .fc-books { grid-template-columns: 1fr; }
    .fc-books-deco { display: none; }
    .fc-t-row { font-size: 11px; padding: 9px 8px; }
  }

  /* ---------- Reduced motion ---------- */
  @media (prefers-reduced-motion: reduce) {
    .fc-page [data-reveal] { opacity: 1; transform: none; transition: none; }
    .fc-page *, .fc-page *::before, .fc-page *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
  }
`;

/* =========================================================
   PAGE
   ========================================================= */

export default function Facilities() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [openAcc, setOpenAcc] = useState<number | null>(0);
  const { openModal } = useAdmissionModal();
  const location = useLocation();

  // Scroll reveal: add "is-visible" on enter, remove on leave (replays each scroll)
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const elements = root.querySelectorAll<HTMLElement>('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Open /facilities#hostel etc. at the right section
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => window.clearTimeout(t);
  }, [location.hash]);

  const goTo = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fc-page" ref={pageRef}>
      <style>{css}</style>

      <PageHero
        eyebrow="World-Class Infrastructure"
        title="Facilities"
        description="Explore the facilities and infrastructure available at ST. Lourdes Engineering College."
        image="/hero/campus4.png"
        breadcrumb="Facilities"
      />

      {/* QUICK NAVIGATION */}
      <div className="fc-jump">
        <div className="fc-wrap fc-jump-list">
          {jumpLinks.map((l) => {
            const Icon = l.icon;
            return (
              <a key={l.id} href={`#${l.id}`} onClick={goTo(l.id)}>
                <Icon size={16} />
                {l.label}
              </a>
            );
          })}
        </div>
      </div>

      {/* =====================================================
          1. LIBRARY
         ===================================================== */}
      <section id="library" className="fc-sec alt">
        <div className="fc-wrap">
          <SectionHead
            eyebrow="Central Library"
            title="Our Library"
            text="Extensive collection of books, e-resources, and digital journals."
          />

          {/* Banner */}
          <Reveal dir="up">
            <div className="fc-banner">
              <img src={libraryImage} alt="MIET Central Library" />
              <div className="fc-banner-body">
                <div className="fc-banner-eyebrow">
                  <i />
                  <span>LIBRARY</span>
                  <i />
                </div>
                <h3>
                  Knowledge Today...
                  <span>Excellence Tomorrow...</span>
                </h3>
                <p>A hub for learning, research and innovation</p>
              </div>
            </div>
          </Reveal>

          {/* About + timings */}
          <div className="fc-lib-about">
            <div className="fc-lib-left">
              <Reveal dir="left">
                <div className="fc-lib-img">
                  <div className="fc-photo">
                    <img src={libraryImage} alt="MIET Library Reading Hall" loading="lazy" />
                  </div>
                  <div className="fc-corner" />
                </div>
              </Reveal>

              <Reveal dir="left" delay={120}>
                <div className="fc-timings">
                  <div className="fc-timings-head">
                    <span>◷</span>
                    <h4>Library Timings</h4>
                  </div>
                  {timings.map((item, i) =>
                    item.heading ? (
                      <div className="fc-t-heading" key={i}>
                        {item.heading}
                      </div>
                    ) : (
                      <div className="fc-t-row" key={i}>
                        <span>{item.name}</span>
                        <span>{item.from}</span>
                        <span>{item.to}</span>
                      </div>
                    )
                  )}
                </div>
              </Reveal>
            </div>

            <Reveal dir="right" delay={100}>
              <div className="fc-lib-text">
                <span className="fc-small">DISCOVER OUR LIBRARY</span>
                <h3>About the Library</h3>
                <div className="fc-line left" />

                <p className="fc-text">
                  The library in MIET with build-up area of 300 Sq.m. has a well-furnished reading
                  hall. MIET Library uses fully automated ILMS software by AutoLib. The automated
                  package of library services provides circulation, acquisitions, cataloguing, web
                  OPAC, Report Generation, Email &amp; SMS Alert etc. Book database is created along
                  with the user's database.
                </p>
                <p className="fc-text">
                  The students and Faculty members are encouraged to utilize the learning materials
                  available in the library. Patrons can borrow books using the ID card issued by the
                  college. Issue return process is fully automated and manual cards are kept as
                  supporting documents for students and faculty.
                </p>
                <p className="fc-text">
                  The MIET Library subscribes to national and international journals. E-Journals like
                  Springer, ProQuest and J-Gate are available in the Library. Computers with LAN
                  connectivity are provided for accessing E-resources. The Library is also Wi-Fi
                  enabled. Free internet browsing and photocopying facilities with nominal charges
                  are available throughout the working hours.
                </p>
                <p className="fc-text">
                  The National Digital Library (NDL) is a digital repository containing textbooks,
                  articles, videos, audiobooks, lectures, theses and other learning media. It
                  provides a single-window search facility to access digital content free of cost.
                </p>
                <p className="fc-text">
                  NPTEL and DELNET facilities are useful to students and staff. DELNET provides Inter
                  Library Loan (ILL) services for requesting books, photocopies and articles. NPTEL
                  and SWAYAM learning videos can be accessed through the facilities provided in the
                  library. Open access is practiced, and departmental libraries also function across
                  the MIET campus. CCTV cameras are installed at strategic locations for
                  surveillance.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Library facilities strip */}
          <Reveal dir="up">
            <div className="fc-strip">
              <div className="fc-strip-title">
                <span>✦</span>
                <h3>
                  Library
                  <br />
                  Facilities
                </h3>
              </div>
              {libraryFacilities.map((f) => (
                <div className="fc-strip-item" key={f.title}>
                  <span className="e">{f.icon}</span>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Collections */}
          <SubHead title="Library Collections" />
          <div className="fc-col-grid">
            {collections.map((c, i) => (
              <Reveal key={c.title} dir={i % 2 === 0 ? 'right' : 'left'} delay={(i % 3) * 110} className="fc-h100">
                <article className="fc-card cream fc-col-card">
                  <div className="e">{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Books + E-resources */}
          <div className="fc-info-grid" style={{ marginTop: 56 }}>
            <Reveal dir="left">
              <article className="fc-panel">
                <div className="fc-panel-head">
                  <span>📖</span>
                  <h3>Books &amp; Periodicals</h3>
                </div>
                <div className="fc-books">
                  <div className="fc-books-text">
                    <p>
                      The Library has abundant collection of books and CD's on various branches of
                      Engineering &amp; Technology.
                    </p>
                    <ul>
                      <li>Periodicals – Magazines</li>
                      <li>Newspapers</li>
                      <li>Special Collections – Question Banks, Project Reports, Back Volumes</li>
                    </ul>
                  </div>
                  <div className="fc-books-deco">📚</div>
                </div>
              </article>
            </Reveal>

            <Reveal dir="right" delay={120}>
              <article className="fc-panel">
                <div className="fc-panel-head">
                  <span>🌐</span>
                  <h3>E-Resources</h3>
                </div>
                <div className="fc-intro">Explore our collection of digital academic resources.</div>

                {resources.map((group, index) => {
                  const isOpen = openAcc === index;
                  return (
                    <div className={`fc-acc ${isOpen ? 'open' : ''}`} key={group.title}>
                      <button
                        type="button"
                        className="fc-acc-btn"
                        onClick={() => setOpenAcc(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={`fc-res-${index}`}
                      >
                        <span className="fc-acc-icon">{isOpen ? '−' : '+'}</span>
                        <span className="fc-acc-title">
                          {group.title}
                          <small>{group.subtitle}</small>
                        </span>
                      </button>

                      <div id={`fc-res-${index}`} className="fc-acc-panel" hidden={!isOpen}>
                        <ul>
                          {group.links.map(([name, url]) => (
                            <li key={name}>
                              {url ? (
                                <a href={url} target="_blank" rel="noopener noreferrer">
                                  {name}
                                  <span>↗</span>
                                </a>
                              ) : (
                                <span className="fc-unlinked">{name}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </article>
            </Reveal>
          </div>

          {/* Useful links */}
          <Reveal dir="up" className="" >
            <div className="fc-panel" style={{ marginTop: 40 }}>
              <div className="fc-panel-head">
                <span>🔗</span>
                <h3>Useful Links</h3>
              </div>
              <div className="fc-useful-grid">
                {usefulLinks.map((group) => (
                  <div className="fc-useful-col" key={group.title}>
                    <h4>{group.title}</h4>
                    <ul>
                      {group.links.map(([name, url]) => (
                        <li key={name}>
                          {url ? (
                            <a href={url} target="_blank" rel="noopener noreferrer">
                              {name}
                            </a>
                          ) : (
                            <span>{name}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="fc-motto">
                  <span>Learn · Research · Grow</span>
                  <div>📖</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal dir="up">
            <div className="fc-quote">
              <span>“</span>
              <p>Empowering minds through knowledge and lifelong learning.</p>
              <small>MIET LIBRARY</small>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          2. HOSTEL
         ===================================================== */}
      <section id="hostel" className="fc-sec">
        <div className="fc-wrap">
          <SectionHead
            eyebrow="Hostel Facilities"
            title="Our Hostel"
            text="Separate, safe, and comfortable hostels for boys and girls."
          />

          {/* Intro */}
          <div className="fc-hostel-hero">
            <Reveal dir="left">
              <p className="fc-eyebrow">Residential Life · 2026–27</p>
              <h3>
                A Place to Stay,
                <span>A Place to Grow.</span>
              </h3>
              <p className="fc-text" style={{ fontSize: 15 }}>
                Experience a comfortable and supportive residential environment at St. Lourdes
                Engineering College. Our separate boys and girls hostels provide students with a
                welcoming atmosphere, essential facilities and a peaceful place to live and learn.
              </p>
              <div className="fc-actions">
                <a href="#hostels" onClick={goTo('hostels')} className="fc-btn maroon">
                  Explore Hostels
                  <ArrowRight size={17} />
                </a>
                <a href="#dining" onClick={goTo('dining')} className="fc-btn outline">
                  Mess &amp; Dining
                </a>
              </div>
            </Reveal>

            <Reveal dir="right" delay={120}>
              <div className="fc-photo tall">
                <img
                  src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=85"
                  alt="Comfortable student accommodation"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>

          {/* Overview */}
          <SubHead title="Comfortable Living, Better Learning" />
          <Reveal dir="up">
            <p className="fc-desc" style={{ maxWidth: 760, margin: '-8px auto 36px', textAlign: 'center' }}>
              Our hostel facilities are designed to provide students with a safe, comfortable and
              disciplined residential environment. We focus on creating a home-like atmosphere that
              supports academic success, personal development and meaningful friendships.
            </p>
          </Reveal>
          <div className="fc-grid-3">
            {hostelOverview.map((o, i) => {
              const Icon = o.icon;
              return (
                <Reveal key={o.title} dir={i === 0 ? 'left' : i === 1 ? 'up' : 'right'} delay={i * 120} className="fc-h100">
                  <article className="fc-card cream fc-over">
                    <div className="fc-ic">
                      <Icon size={30} />
                    </div>
                    <h3>{o.title}</h3>
                    <p className="fc-card-text">{o.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Boys & Girls */}
          <div id="hostels" style={{ scrollMarginTop: 80 }}>
            <SubHead title="Separate Hostels for Boys & Girls" />
            <Reveal dir="up">
              <p className="fc-desc" style={{ maxWidth: 760, margin: '-8px auto 36px', textAlign: 'center' }}>
                We provide separate residential facilities for boys and girls, with essential
                amenities and a comfortable atmosphere designed to support student well-being.
              </p>
            </Reveal>

            <div className="fc-grid-2">
              {hostels.map((h, i) => (
                <Reveal key={h.title} dir={i === 0 ? 'left' : 'right'} delay={i * 100} className="fc-h100">
                  <article className="fc-card fc-hostel-card">
                    <div className="fc-hostel-img">
                      <img src={h.image} alt={h.alt} loading="lazy" />
                    </div>
                    <div className="fc-hostel-body">
                      <p className="fc-eyebrow" style={{ fontSize: 11 }}>
                        Residential Facility
                      </p>
                      <h3>{h.title}</h3>
                      <p className="fc-text">{h.text}</p>

                      <div className="fc-fac-list">
                        {h.items.map(([Icon, label]) => (
                          <div className="fc-fac-item" key={label}>
                            <Icon size={18} />
                            {label}
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Mess & Dining */}
          <div id="dining" style={{ scrollMarginTop: 80, marginTop: 80 }}>
            <div className="fc-split">
              <Reveal dir="left" className="fc-split-img">
                <div className="fc-photo">
                  <img
                    src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85"
                    alt="Freshly prepared food and dining"
                    loading="lazy"
                  />
                </div>
              </Reveal>

              <Reveal dir="right" delay={120} className="fc-split-text">
                <p className="fc-eyebrow">Healthy Residential Living</p>
                <h3 className="fc-lab-title" style={{ fontSize: 'clamp(26px, 3.6vw, 38px)' }}>
                  Mess &amp; Dining
                  <br />
                  <span style={{ color: 'var(--gold)' }}>Facilities</span>
                </h3>
                <div className="fc-line left" />
                <p className="fc-text">
                  Our hostel dining facilities aim to provide students with a comfortable and hygienic
                  place to enjoy their daily meals. Food arrangements are designed with attention to
                  cleanliness, quality and the everyday nutritional needs of students.
                </p>
                <p className="fc-text">
                  A well-maintained dining environment encourages healthy eating habits and provides
                  students with an opportunity to enjoy their meals together.
                </p>

                <div className="fc-dining-points">
                  {diningPoints.map((d) => {
                    const Icon = d.icon;
                    return (
                      <div className="fc-dpoint" key={d.title}>
                        <div className="ic">
                          <Icon size={21} />
                        </div>
                        <div>
                          <h4>{d.title}</h4>
                          <p>{d.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Amenities */}
          <SubHead title="Hostel Facilities & Amenities" />
          <Reveal dir="up">
            <p className="fc-desc" style={{ maxWidth: 760, margin: '-8px auto 36px', textAlign: 'center' }}>
              Essential amenities and supportive facilities contribute to a convenient and
              comfortable residential experience for students.
            </p>
          </Reveal>
          <div className="fc-grid-3">
            {amenities.map((a, i) => {
              const Icon = a.icon;
              return (
                <Reveal key={a.title} dir={i % 2 === 0 ? 'left' : 'right'} delay={(i % 3) * 100} className="fc-h100">
                  <article className="fc-card">
                    <div className="fc-ic">
                      <Icon size={25} />
                    </div>
                    <h3 style={{ marginTop: 18 }}>{a.title}</h3>
                    <p className="fc-card-text">{a.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* CTA */}
          <Reveal dir="up">
            <div className="fc-cta">
              <p className="fc-eyebrow">Begin Your Campus Journey</p>
              <h3>Make Our Hostel Your Second Home</h3>
              <p className="t">
                Enjoy a comfortable residential experience while focusing on your education, building
                friendships and creating memorable college experiences.
              </p>
              <button type="button" onClick={openModal} className="fc-btn dark">
                Apply for Admission
                <ArrowRight size={18} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          3. COMPUTER LABS
         ===================================================== */}
      <section id="computer-labs" className="fc-sec alt">
        <div className="fc-wrap">
          <SectionHead
            eyebrow="Computer Labs"
            title="Computer Laboratories"
            text="Modern computing labs with high-speed internet and latest software."
          />

          {computerLabs.map((lab) => (
            <LabBlock key={lab.label} lab={lab} eyebrow="Computer Labs" />
          ))}
        </div>
      </section>

      {/* =====================================================
          4. SCIENCE LABORATORIES
         ===================================================== */}
      <section id="science-labs" className="fc-sec">
        <div className="fc-wrap">
          <SectionHead
            eyebrow="Science Laboratories"
            title="Science Laboratories"
            text="Well-equipped labs for electronics, physics, and chemistry."
          />

          {scienceLabs.map((lab, i) => (
            <LabBlock key={lab.label} lab={lab} reverse={i % 2 === 1} eyebrow="Science Laboratories" />
          ))}
        </div>
      </section>
    </div>
  );
}