import React, { useEffect, useRef, useState } from "react";

type FacultyMember = {
  id: number;
  name: string;
  designation: string;
  department: string;
  image: string;
  qualifications: string[];
  experience: string;
  specialization: string[];
  biography: string;
  research: string;
};

const facultyMembers: FacultyMember[] = [
  {
    id: 1,
    name: "Dr. J. Sivamurugan",
    designation: "Professor & HOD - CSE",
    department: "Computer Science and Engineering",
    image: "/faculties/sivamurugan.png",
    qualifications: ["B.E.", "M.E.", "Ph.D."],
    experience: "Teaching experience: 26 years",
    specialization: ["Computer Science and Engineering"],
    biography:
      "Professor and Head of the Department of Computer Science and Engineering with 26 years of teaching experience. Holds B.E., M.E. and Ph.D. degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "Research in Medical image processing, along with a Ph.D.",
  },
  {
    id: 2,
    name: "Mr. M. John S Kumar",
    designation: "Assistant Professor & HOD CSE - Cyber Security",
    department: "Computer Science and Engineering (Cyber Security)",
    image: "/faculties/john.png",
    qualifications: ["B.E.", "M.E."],
    experience: "Teaching experience: 26 years",
    specialization: ["Computer Science and Engineering", "Cyber Security"],
    biography:
      "Assistant Professor and Head of the Department of Computer Science and Engineering (Cyber Security) with 26 years of teaching experience. Holds B.E. and M.E. degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 3,
    name: "Mrs. V. Suvarnavani",
    designation: "Assistant Professor & HOD - ECE",
    department: "Electronics and Communication Engineering (ECE)",
    image: "/faculties/vani.png",
    qualifications: ["B.E.", "M.Tech."],
    experience: "Teaching experience: 21 years",
    specialization: ["Electronics and Communication Engineering"],
    biography:
      "Assistant Professor and Head of the Department of Electronics and Communication Engineering with 21 years of teaching experience. Holds B.E. and M.Tech. degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 4,
    name: "Mr. J. Maria Lenin Prathap",
    designation: "Assistant Professor of Mathematics & HOD - S & H",
    department: "Science & Humanities (S & H)",
    image: "/faculties/maria.png",
    qualifications: ["B.Sc.", "B.Ed.", "M.Sc.", "M.Phil.", "Ph.D. (pursuing)"],
    experience: "Teaching experience: 11 years",
    specialization: ["Mathematics"],
    biography:
      "Assistant Professor of Mathematics and Head of the Department of Science & Humanities with 11 years of teaching experience. Holds B.Sc., B.Ed., M.Sc. and M.Phil. degrees and is currently pursuing a Ph.D. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 5,
    name: "Mrs. A. Agalya",
    designation: "Assistant Professor",
    department: "Electrical and Electronics Engineering",
    image: "/faculties/agalya.png",
    qualifications: ["B.E.", "M.E."],
    experience: "Teaching experience: 5 years and 6 months",
    specialization: ["Electrical and Electronics Engineering"],
    biography:
      "Assistant Professor in the Department of Electrical and Electronics Engineering with 5 years and 6 months of teaching experience. Holds B.E. and M.E. degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 6,
    name: "Mrs. C. Karthiga",
    designation: "Assistant Professor",
    department: "Electronics and Communication Engineering",
    image: "/faculties/karthiga.png",
    qualifications: ["B.E.", "M.E.", "Ph.D. (pursuing)"],
    experience: "Teaching experience: 2 years and 5 months",
    specialization: ["Electronics and Communication Engineering"],
    biography:
      "Assistant Professor in the Department of Electronics and Communication Engineering with 2 years and 5 months of teaching experience. Holds B.E. and M.E. degrees and is currently pursuing a Ph.D. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 7,
    name: "Mr. A. Sivakumar",
    designation: "Assistant Professor",
    department: "Electronics and Communication Engineering",
    image: "/faculties/sivakumar.png",
    qualifications: ["B.E.", "M.E."],
    experience: "Teaching experience: 18 years",
    specialization: ["Electronics and Communication Engineering"],
    biography:
      "Assistant Professor in the Department of Electronics and Communication Engineering with 18 years of teaching experience. Holds B.E. and M.E. degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 8,
    name: "Mrs. V. Maha",
    designation: "Assistant Professor",
    department: "Computer Science and Engineering",
    image: "/faculties/maha.png",
    qualifications: ["B.Tech.", "M.E."],
    experience: "Teaching experience: 3 years",
    specialization: ["Computer Science and Engineering"],
    biography:
      "Assistant Professor in the Department of Computer Science and Engineering with 3 years of teaching experience. Holds B.Tech. and M.E. degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 9,
    name: "Mrs. R. Ramya",
    designation: "Assistant Professor",
    department:
      "Computer Science and Engineering (Artificial Intelligence and Data Science)",
    image: "/faculties/ramya.png",
    qualifications: ["B.E.", "M.E."],
    experience: "Teaching experience: 7 years and 4 months",
    specialization: [
      "Computer Science and Engineering",
      "Artificial Intelligence and Data Science",
    ],
    biography:
      "Assistant Professor in the Department of Computer Science and Engineering (Artificial Intelligence and Data Science) with 7 years and 4 months of teaching experience. Holds B.E. and M.E. degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 10,
    name: "Ms. K. Sharmila Devi",
    designation: "Assistant Professor",
    department: "Computer Science and Engineering (Information Technology)",
    image: "/faculties/Sharmila.png",
    qualifications: ["B.E.", "M.E."],
    experience: "Teaching experience: 7 years and 6 months",
    specialization: [
      "Computer Science and Engineering",
      "Information Technology",
    ],
    biography:
      "Assistant Professor in the Department of Computer Science and Engineering (Information Technology) with 7 years and 6 months of teaching experience. Holds B.E. and M.E. degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 11,
    name: "Mr. Hemanth Prasath",
    designation: "Assistant Professor",
    department: "Computer Science and Engineering",
    image: "/faculties/hemanth.png",
    qualifications: ["B.C.A.", "M.Sc.", "M.Tech.", "Ph.D. (pursuing)"],
    experience: "Teaching experience: 3 years",
    specialization: ["Computer Science and Engineering"],
    biography:
      "Assistant Professor in the Department of Computer Science and Engineering with 3 years of teaching experience. Holds B.C.A., M.Sc. and M.Tech. degrees and is currently pursuing a Ph.D. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 12,
    name: "Mrs. M. Swathisri",
    designation: "Assistant Professor",
    department: "Master of Business Administration (MBA)",
    image: "/faculties/saraswathi.png",
    qualifications: ["B.Tech.", "MBA"],
    experience: "Teaching experience: 6 months",
    specialization: ["Business Administration"],
    biography:
      "Assistant Professor in the Department of Master of Business Administration (MBA) with 6 months of teaching experience. Holds B.Tech. and MBA degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of students.",
    research: "",
  },
  {
    id: 13,
    name: "Mrs. V. Ezhilarasi",
    designation: "Assistant Professor of Mathematics",
    department: "Science & Humanities (S & H)",
    image: "/faculties/Elavarasi.png",
    qualifications: ["D.T.Ed.", "B.Sc.", "M.Sc.", "M.Phil.", "Ph.D. (pursuing)"],
    experience: "Teaching experience: 4 years and 6 months",
    specialization: ["Mathematics"],
    biography:
      "Assistant Professor of Mathematics in the Department of Science & Humanities with 4 years and 6 months of teaching experience. Holds D.T.Ed., B.Sc., M.Sc. and M.Phil. degrees and is currently pursuing a Ph.D. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 14,
    name: "Dr. S. Raja",
    designation: "Assistant Professor of Physics",
    department: "Science & Humanities (S & H)",
    image: "/faculties/raja.png",
    qualifications: ["B.Sc.", "B.Ed.", "M.Sc.", "Ph.D.", "NPDF"],
    experience: "Research experience: 2 years, Industrial experience: 2 years",
    specialization: ["Physics"],
    biography:
      "Assistant Professor of Physics in the Department of Science & Humanities with 2 years of research experience and 2 years of industrial experience. Holds B.Sc., B.Ed., M.Sc. and Ph.D. degrees along with an NPDF. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research:
      "2 years of research experience in Physics, along with a Ph.D. and NPDF.",
  },
  {
    id: 15,
    name: "Mr. S. Nagendrapramoth",
    designation: "Assistant Professor of English",
    department: "Science & Humanities (S & H)",
    image: "/faculties/pramoth.png",
    qualifications: ["B.A.", "M.A.", "Ph.D. (pursuing)"],
    experience: "Teaching experience: 1 year and 7 months",
    specialization: ["English"],
    biography:
      "Assistant Professor of English in the Department of Science & Humanities with 1 year and 7 months of teaching experience. Holds B.A. and M.A. degrees and is currently pursuing a Ph.D. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
  {
    id: 16,
    name: "Ms. M. Priya",
    designation: "Assistant Professor of Chemistry",
    department: "Science & Humanities (S & H)",
    image: "/faculties/priya.png",
    qualifications: ["B.Sc.", "M.Sc."],
    experience: "Teaching experience: 6 months",
    specialization: ["Chemistry"],
    biography:
      "Assistant Professor of Chemistry in the Department of Science & Humanities with 6 months of teaching experience. Holds B.Sc. and M.Sc. degrees. Dedicated to academic excellence, innovative teaching, research and the professional development of engineering students.",
    research: "",
  },
];

/* Small inline icons used in the profile popup */
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
} as const;

const PersonIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="7.5" r="4.2" />
    <path d="M3.5 21c0-4.7 3.8-8 8.5-8s8.5 3.3 8.5 8z" />
  </svg>
);

const CapIcon = () => (
  <svg {...iconProps}>
    <path d="M12 3 0.8 9 12 15l9.2-4.9V17h2V9z" />
    <path d="M5.5 13.4v3.9c0 1.6 3 3.2 6.5 3.2s6.5-1.6 6.5-3.2v-3.9L12 17z" />
  </svg>
);

const InfoIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <rect x="10.6" y="10.4" width="2.8" height="7" rx="1" fill="#68182b" />
    <circle cx="12" cy="7.2" r="1.6" fill="#68182b" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg {...iconProps}>
    <path d="M9 4h6a1.5 1.5 0 0 1 1.5 1.5V7H21a1.5 1.5 0 0 1 1.5 1.5V12h-21V8.5A1.5 1.5 0 0 1 3 7h4.5V5.5A1.5 1.5 0 0 1 9 4zm.5 3h5V5.5h-5z" />
    <path d="M1.5 13.5h8v1.6h5v-1.6h8v5.5A1.5 1.5 0 0 1 21 20.5H3A1.5 1.5 0 0 1 1.5 19z" />
  </svg>
);

const StarIcon = () => (
  <svg {...iconProps}>
    <path d="m12 2.2 2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17l-6 3.3 1.3-6.6L2.4 9.1l6.7-.8z" />
  </svg>
);

const MicroscopeIcon = () => (
  <svg {...iconProps}>
    <path d="M9.5 2.5 12.6 4l-1.1 2.2 1.4.7-3.2 6.4a4.2 4.2 0 0 1-1.2-.6L6.4 11.5l-1.1-.5 4.2-8.5zM4 21v-2h16v2z" />
    <path d="M13.5 8.2a5.6 5.6 0 0 1 3.6 9.8H20v1.6H8v-1.6h2.1a5.6 5.6 0 0 1 3.4-9.8z" opacity=".9" />
  </svg>
);

export default function Faculty() {
  const [selectedFaculty, setSelectedFaculty] =
    useState<FacultyMember | null>(null);

  const gridRef = useRef<HTMLElement | null>(null);

  // Heading reveal (scroll animation)
  useEffect(() => {
    const page = document.querySelector(".faculty-page");
    if (!page) return;

    const elements =
      page.querySelectorAll<HTMLElement>("[data-reveal]");

    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // Fly-in and settle animation for the faculty cards
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const cards = Array.from(
      grid.querySelectorAll<HTMLElement>(".faculty-card")
    );

    // Uses layout positions (offsetLeft/offsetTop), which are not
    // affected by transforms, so it stays correct on resize.
    const setup = () => {
      const originX = grid.offsetWidth / 2;
      const originY = grid.offsetHeight / 2;

      cards.forEach((card, i) => {
        const cardX = card.offsetLeft + card.offsetWidth / 2;
        const cardY = card.offsetTop + card.offsetHeight / 2;

        card.style.setProperty("--fly-x", `${originX - cardX}px`);
        card.style.setProperty("--fly-y", `${originY - cardY}px`);
        card.style.setProperty(
          "--fly-rot",
          `${i % 2 === 0 ? -14 : 14}deg`
        );
        card.style.setProperty("--fly-delay", `${i * 160}ms`);
      });
    };

    setup();
    cards.forEach((card) => card.classList.add("fly-ready"));
    window.addEventListener("resize", setup);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          cards.forEach((card) => card.classList.add("fly-in"));
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(grid);

    return () => {
      window.removeEventListener("resize", setup);
      observer.disconnect();
    };
  }, []);

  // Profile popup: lock scroll and close on Escape
  useEffect(() => {
    if (!selectedFaculty) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedFaculty(null);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedFaculty]);

  return (
    <main className="faculty-page">
      <style>{`
        .faculty-page {
          --maroon: #68182b;
          --maroon-dark: #350812;
          --maroon-deep: #24050c;
          --gold: #d6ad55;
          --gold-light: #f6dfa0;
          --cream: #fbf7f0;
          --ink: #38262a;
          --muted: #76676a;

          min-height: 100vh;
          overflow: clip;
          color: var(--ink);
          background: var(--cream);
          font-family: Arial, Helvetica, sans-serif;
        }

        .faculty-page *,
        .faculty-page *::before,
        .faculty-page *::after {
          box-sizing: border-box;
        }

        .faculty-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 110px 5% 76px;
        }

        .faculty-heading {
          margin-bottom: 36px;
          text-align: center;
        }

        .faculty-eyebrow {
          margin: 0 0 12px;
          color: #9b7126;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .26em;
          text-transform: uppercase;
        }

        .faculty-title {
          margin: 0;
          color: var(--maroon);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(34px, 4.2vw, 52px);
          line-height: 1.2;
        }

        .faculty-title span {
          color: #b68a35;
        }

        .faculty-subtitle {
          max-width: 720px;
          margin: 14px auto 0;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .faculty-heading-line {
          position: relative;
          left: 50%;
          width: 100vw;
          height: 3px;
          margin-top: 34px;
          transform: translateX(-50%);
          background: linear-gradient(
            90deg,
            #9b7126,
            #f8e5ad,
            #c69b43,
            #f8e5ad,
            #9b7126
          );
          box-shadow: 0 2px 14px #d6ad5540;
        }

        /* Faculty card grid */
        .faculty-grid {
          position: relative;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          align-items: stretch;
          gap: 24px;
        }

        .faculty-card {
          min-width: 0;
          overflow: hidden;
          border: 1px solid #e3d1a7;
          border-radius: 12px;
          background: #fffdf9;
          box-shadow: 0 5px 18px #453d100a;
          transition:
            transform .35s ease,
            border-color .35s ease,
            box-shadow .35s ease;
        }

        .faculty-card:hover {
          transform: translateY(-7px);
          border-color: var(--gold);
          box-shadow:
            0 16px 32px #99840ee1,
            0 0 0 1px #dba329d0;
        }

        /* Fly-in and settle animation */
        .faculty-card.fly-ready {
          opacity: 0;
          transform: translate3d(var(--fly-x, 0), var(--fly-y, 0), 0)
            rotate(var(--fly-rot, 0deg)) scale(.4);
          will-change: transform, opacity;
        }

        .faculty-card.fly-ready.fly-in {
          opacity: 1;
          transform: none;
          animation: facultyFly 1.1s cubic-bezier(.22, 1, .36, 1) backwards;
          animation-delay: var(--fly-delay, 0ms);
        }

        /* Keeps hover working after the animation finishes */
        .faculty-card.fly-ready.fly-in:hover {
          transform: translateY(-7px);
          border-color: var(--gold);
          box-shadow:
            0 16px 32px #99840ee1,
            0 0 0 1px #dba329d0;
        }

        @keyframes facultyFly {
          0% {
            opacity: 0;
            transform: translate3d(var(--fly-x), var(--fly-y), 0)
              rotate(var(--fly-rot)) scale(.4);
          }
          20% {
            opacity: 1;
          }
          75% {
            opacity: 1;
            transform: translate3d(0, 6px, 0) rotate(1.5deg) scale(1.03);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
        }

        .faculty-card-photo-wrap {
          position: relative;
          height: 260px;
          overflow: hidden;
          background: #eee5d8;
        }

        .faculty-card-photo-wrap::after {
          position: absolute;
          inset: auto 0 0;
          height: 5px;
          background: linear-gradient(
            90deg,
            var(--maroon),
            var(--gold-light),
            var(--maroon)
          );
          content: "";
        }

        .faculty-card-photo {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          transition: transform .55s ease;
        }

        .faculty-card:hover .faculty-card-photo {
          transform: scale(1.055);
        }

        .faculty-card-body {
          display: flex;
          min-height: 100px;
          flex-direction: column;
          align-items: center;
          padding: 21px 15px 18px;
          text-align: center;
        }

        .faculty-card-name {
          margin: 0;
          color: var(--maroon);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          line-height: 1.45;
          overflow-wrap: anywhere;
        }

        .faculty-card-designation {
          margin: 7px 0 5px;
          color: #9b7126;
          font-size: 13px;
          font-weight: 700;
          line-height: 1.5;
        }

        .faculty-card-department {
          margin: 0 0 18px;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.6;
        }

        .faculty-view-button {
          width: 100%;
          max-width: 190px;
          margin-top: auto;
          padding: 11px 14px;
          border: 1px solid var(--maroon);
          border-radius: 5px;
          color: #fff;
          background: var(--maroon);
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
          transition:
            color .25s ease,
            background .25s ease,
            border-color .25s ease,
            transform .25s ease;
        }

        .faculty-view-button:hover {
          transform: translateY(-2px);
          border-color: var(--gold);
          color: var(--maroon-dark);
          background: linear-gradient(
            110deg,
            #dfb95f,
            #f9e6ab,
            #d0a34a
          );
        }

        .faculty-empty {
          grid-column: 1 / -1;
          padding: 45px 20px;
          border: 1px dashed #cbb981;
          border-radius: 9px;
          color: var(--muted);
          text-align: center;
        }

        /* Scroll reveal animations (heading) */
        .faculty-page [data-reveal] {
          opacity: 0;
          transition:
            opacity .75s ease,
            transform .75s cubic-bezier(.2, .7, .2, 1);
          transition-delay: var(--reveal-delay, 0ms);
        }

        .faculty-page [data-reveal="left"] {
          transform: translate3d(-48px, 0, 0);
        }

        .faculty-page [data-reveal="right"] {
          transform: translate3d(48px, 0, 0);
        }

        .faculty-page [data-reveal="up"],
        .faculty-page [data-reveal]:not([data-reveal="left"]):not([data-reveal="right"]) {
          transform: translate3d(0, 35px, 0);
        }

        .faculty-page [data-reveal].is-visible {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }

        /* ============================================
           Faculty profile popup (redesigned, compact)
           ============================================ */
        .faculty-profile-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: #18050bd9;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          animation: facultyOverlayIn .25s ease both;
        }

        .faculty-profile-panel {
          position: relative;
          display: grid;
          grid-template-columns: minmax(200px, .68fr) minmax(0, 1.5fr);
          gap: 24px;
          width: 100%;
          max-width: 1000px;
          max-height: 88vh;
          overflow-y: auto;
          margin: 0;
          padding: 26px 24px 44px;
          border: 2px solid var(--gold);
          border-radius: 22px;
          color: var(--ink);
          background:
            radial-gradient(
              circle at 0 0,
              var(--maroon) 0 60px,
              var(--gold) 60px 63px,
              transparent 64px
            ),
            radial-gradient(
              circle at 0 0,
              transparent 0 74px,
              #e8c978 74px 76px,
              transparent 77px
            ),
            linear-gradient(
              0deg,
              var(--maroon) 0 20px,
              var(--gold) 20px 23px,
              transparent 23px
            ),
            radial-gradient(
              ellipse at 85% 30%,
              #f3e6c8 0,
              transparent 55%
            ),
            var(--cream);
          background-repeat: no-repeat;
          box-shadow: 0 24px 75px #0006;
          animation: facultyPanelIn .35s ease both;
        }

        .faculty-profile-photo-wrap {
          position: relative;
          z-index: 1;
          align-self: start;
          width: 100%;
          min-height: 320px;
          height: 100%;
          max-height: 420px;
          overflow: hidden;
          border: 2px solid var(--gold);
          border-radius: 14px;
          background: #eee5d8;
          box-shadow:
            0 0 0 3px #fffdf8,
            0 0 0 4px #e3c677,
            0 8px 18px #4a1b0a33;
        }

        .faculty-profile-photo {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 320px;
          object-fit: cover;
          object-position: center top;
        }

        .faculty-profile-content {
          position: relative;
          z-index: 1;
          min-width: 0;
          padding: 0 4px 0 0;
        }

        .faculty-profile-kicker-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 10px;
          padding-right: 44px;
        }

        .faculty-profile-kicker-row::after {
          flex: 1;
          height: 2px;
          background: linear-gradient(90deg, var(--gold), transparent);
          content: "";
        }

        .faculty-profile-kicker {
          display: inline-block;
          padding: 2px;
          margin: 0;
          background: linear-gradient(135deg, #f6dfa0, #b88b2e, #f6dfa0);
          clip-path: polygon(7% 0, 93% 0, 100% 50%, 93% 100%, 7% 100%, 0 50%);
        }

        .faculty-profile-kicker span {
          display: block;
          padding: 6px 32px;
          color: #fff;
          background: linear-gradient(180deg, #7d1d33, var(--maroon-dark));
          clip-path: polygon(7% 0, 93% 0, 100% 50%, 93% 100%, 7% 100%, 0 50%);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .faculty-profile-name {
          margin: 0;
          padding-right: 34px;
          color: var(--maroon);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(22px, 2.6vw, 32px);
          font-weight: 700;
          line-height: 1.2;
          overflow-wrap: anywhere;
        }

        .faculty-profile-line {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .faculty-profile-line svg {
          flex: 0 0 auto;
          width: 20px;
          height: 20px;
          color: var(--maroon);
        }

        .faculty-profile-role {
          margin: 7px 0 3px;
          color: var(--maroon);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(14px, 1.6vw, 19px);
          font-weight: 700;
          line-height: 1.35;
        }

        .faculty-profile-department {
          margin: 0;
          color: var(--ink);
          font-size: clamp(12px, 1.2vw, 14px);
          line-height: 1.5;
        }

        .faculty-profile-divider {
          position: relative;
          height: 2px;
          margin: 13px 0 12px;
          background: linear-gradient(
            90deg,
            var(--gold),
            #e8d6a9 60%,
            transparent
          );
        }

        .faculty-profile-divider::after {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 7px;
          height: 7px;
          border: 2px solid var(--gold);
          background: var(--cream);
          transform: translate(-50%, -50%) rotate(45deg);
          content: "";
        }

        .faculty-profile-about-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 7px;
          padding: 4px 30px 4px 6px;
          border-radius: 999px 0 0 999px;
          color: #fff;
          background: linear-gradient(90deg, var(--maroon-dark), #7d1d33);
          clip-path: polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
          box-shadow: inset -5px 0 0 -2px var(--gold);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 14px;
          font-weight: 700;
        }

        .faculty-profile-about-badge svg {
          width: 20px;
          height: 20px;
          color: #fff;
        }

        .faculty-profile-biography {
          margin: 0;
          color: #2f2326;
          font-size: 12px;
          line-height: 1.65;
        }

        .faculty-profile-details {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin-top: 13px;
        }

        .faculty-profile-details > div:last-child:nth-child(odd) {
          grid-column: 1 / -1;
        }

        .faculty-info-box {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          padding: 8px 12px 8px 9px;
          border: 2px solid #e0bd6c;
          border-radius: 16px;
          background: linear-gradient(180deg, #fff8e6, #f9ecc9);
          box-shadow: 0 3px 8px #7a5a1a1f;
        }

        .faculty-info-icon {
          display: flex;
          flex: 0 0 auto;
          width: 40px;
          height: 40px;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: #fff;
          background: radial-gradient(circle at 35% 30%, #8d2038, var(--maroon-dark));
          box-shadow: 0 0 0 2px #f6dfa0 inset;
        }

        .faculty-info-icon svg {
          width: 21px;
          height: 21px;
        }

        .faculty-info-text {
          min-width: 0;
          padding-left: 10px;
          border-left: 2px solid #8a2a3d;
        }

        .faculty-info-text h4 {
          margin: 0 0 2px;
          color: var(--maroon);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 13.5px;
          font-weight: 700;
        }

        .faculty-info-text p {
          margin: 0;
          color: #2f2326;
          font-size: 11px;
          line-height: 1.45;
          overflow-wrap: anywhere;
        }

        .faculty-profile-close {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 3;
          display: flex;
          width: 34px;
          height: 34px;
          align-items: center;
          justify-content: center;
          border: 2px solid #f6dfa0;
          border-radius: 50%;
          color: #fff;
          background: radial-gradient(circle at 35% 30%, #a3213c, var(--maroon-dark));
          box-shadow: 0 4px 12px #35081255;
          cursor: pointer;
          font-size: 22px;
          line-height: 1;
          transition:
            color .2s ease,
            background .2s ease,
            transform .2s ease;
        }

        .faculty-profile-close:hover {
          transform: rotate(90deg);
          color: var(--maroon-dark);
          background: #f6dfa0;
        }

        @keyframes facultyOverlayIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes facultyPanelIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 1100px) {
          .faculty-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .faculty-card-photo-wrap {
            height: 225px;
          }

          .faculty-profile-panel {
            gap: 20px;
            padding: 24px 20px 42px;
          }

          .faculty-profile-photo-wrap,
          .faculty-profile-photo {
            min-height: 290px;
          }
        }

        @media (max-width: 760px) {
          .faculty-container {
            padding: 100px 4% 50px;
          }

          .faculty-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px;
          }

          .faculty-card-photo-wrap {
            height: 250px;
          }

          .faculty-card-body {
            min-height: 0;
            padding: 12px 10px 14px;
          }

          .faculty-card-department {
            margin-bottom: 12px;
          }

          .faculty-card-name {
            font-size: 16px;
          }

          .faculty-profile-overlay {
            padding: 12px;
          }

          .faculty-profile-panel {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
            max-width: 440px;
            max-height: 86vh;
            padding: 18px 14px 40px;
            border-radius: 16px;
          }

          .faculty-profile-photo-wrap {
            width: 100%;
            max-width: 200px;
            height: 220px;
            min-height: 0;
            margin: 0 auto;
          }

          .faculty-profile-photo {
            min-height: 0;
          }

          .faculty-profile-content {
            padding: 0 2px 6px;
          }

          .faculty-profile-kicker-row {
            justify-content: center;
            padding-right: 0;
          }

          .faculty-profile-kicker-row::after {
            display: none;
          }

          .faculty-profile-kicker span {
            padding: 6px 24px;
            font-size: 11px;
          }

          .faculty-profile-name {
            padding-right: 0;
            text-align: center;
          }

          .faculty-profile-details {
            grid-template-columns: minmax(0, 1fr);
            gap: 9px;
          }
        }

        @media (max-width: 520px) {
          .faculty-container {
            padding: 90px 16px 40px;
          }

          .faculty-grid {
            gap: 12px;
          }

          .faculty-card-photo-wrap {
            height: 210px;
          }

          .faculty-card-body {
            min-height: 0;
            padding: 10px 8px 12px;
          }

          .faculty-card-name {
            font-size: 14px;
          }

          .faculty-card-designation {
            font-size: 11px;
          }

          .faculty-card-department {
            font-size: 11px;
          }

          .faculty-view-button {
            padding: 9px 6px;
            font-size: 11px;
          }

          .faculty-profile-panel {
            padding: 16px 12px 38px;
          }

          .faculty-profile-photo-wrap {
            height: 190px;
            max-width: 170px;
          }

          .faculty-profile-name {
            font-size: 20px;
          }

          .faculty-profile-role {
            font-size: 14px;
          }

          .faculty-profile-department {
            font-size: 12px;
          }

          .faculty-profile-biography {
            font-size: 11px;
            line-height: 1.6;
          }

          .faculty-info-icon {
            width: 34px;
            height: 34px;
          }

          .faculty-info-icon svg {
            width: 18px;
            height: 18px;
          }

          .faculty-info-text h4 {
            font-size: 12.5px;
          }

          .faculty-info-text p {
            font-size: 10.5px;
          }

          .faculty-profile-close {
            top: 8px;
            right: 8px;
            width: 30px;
            height: 30px;
            font-size: 20px;
          }

          .faculty-profile-overlay {
            padding: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .faculty-page *,
          .faculty-page *::before,
          .faculty-page *::after {
            scroll-behavior: auto !important;
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }

          .faculty-page [data-reveal] {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div className="faculty-container">
        <header className="faculty-heading" data-reveal="left">
          <div className="faculty-heading-content">
            <p className="faculty-eyebrow">
              ST. Lourdes Engineering College
            </p>

            <h1 className="faculty-title">
              Meet Our <span>Faculty</span>
            </h1>

            <p className="faculty-subtitle">
              Meet the educators, researchers and mentors committed
              to engineering excellence, innovation, practical
              learning and the professional growth of our students.
            </p>
          </div>

          <div className="faculty-heading-line" />
        </header>

        <section
          ref={gridRef}
          className="faculty-grid"
          aria-label="Faculty directory"
        >
          {facultyMembers.map((faculty) => (
            <article className="faculty-card" key={faculty.id}>
              <div className="faculty-card-photo-wrap">
                <img
                  className="faculty-card-photo"
                  src={faculty.image}
                  alt={faculty.name}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.visibility = "hidden";
                  }}
                />
              </div>

              <div className="faculty-card-body">
                <h2 className="faculty-card-name">{faculty.name}</h2>

                <p className="faculty-card-designation">
                  {faculty.designation}
                </p>

                <p className="faculty-card-department">
                  {faculty.department}
                </p>

                <button
                  className="faculty-view-button"
                  type="button"
                  onClick={() => setSelectedFaculty(faculty)}
                >
                  View Profile <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>

      {selectedFaculty && (
        <div
          className="faculty-profile-overlay"
          onClick={() => setSelectedFaculty(null)}
        >
          <section
            className="faculty-profile-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`Profile of ${selectedFaculty.name}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="faculty-profile-close"
              onClick={() => setSelectedFaculty(null)}
              aria-label="Close faculty profile"
            >
              ×
            </button>

            <div className="faculty-profile-photo-wrap">
              <img
                className="faculty-profile-photo"
                src={selectedFaculty.image}
                alt={selectedFaculty.name}
              />
            </div>

            <div className="faculty-profile-content">
              <div className="faculty-profile-kicker-row">
                <p className="faculty-profile-kicker">
                  <span>Faculty Profile</span>
                </p>
              </div>

              <h2 className="faculty-profile-name">
                {selectedFaculty.name}
              </h2>

              <div className="faculty-profile-line">
                <PersonIcon />
                <p className="faculty-profile-role">
                  {selectedFaculty.designation}
                </p>
              </div>

              <div className="faculty-profile-line">
                <CapIcon />
                <p className="faculty-profile-department">
                  {selectedFaculty.department}
                </p>
              </div>

              <div className="faculty-profile-divider" />

              <div className="faculty-profile-about-badge">
                <InfoIcon />
                About
              </div>
              <p className="faculty-profile-biography">
                {selectedFaculty.biography}
              </p>

              <div className="faculty-profile-details">
                {selectedFaculty.qualifications.length > 0 && (
                  <div className="faculty-info-box">
                    <span className="faculty-info-icon">
                      <CapIcon />
                    </span>
                    <div className="faculty-info-text">
                      <h4>Qualifications</h4>
                      <p>{selectedFaculty.qualifications.join(" | ")}</p>
                    </div>
                  </div>
                )}

                {selectedFaculty.experience && (
                  <div className="faculty-info-box">
                    <span className="faculty-info-icon">
                      <BriefcaseIcon />
                    </span>
                    <div className="faculty-info-text">
                      <h4>Professional Experience</h4>
                      <p>{selectedFaculty.experience}</p>
                    </div>
                  </div>
                )}

                {selectedFaculty.specialization.length > 0 && (
                  <div className="faculty-info-box">
                    <span className="faculty-info-icon">
                      <StarIcon />
                    </span>
                    <div className="faculty-info-text">
                      <h4>Specialization</h4>
                      <p>{selectedFaculty.specialization.join(" | ")}</p>
                    </div>
                  </div>
                )}

                {selectedFaculty.research && (
                  <div className="faculty-info-box">
                    <span className="faculty-info-icon">
                      <MicroscopeIcon />
                    </span>
                    <div className="faculty-info-text">
                      <h4>Research Interests</h4>
                      <p>{selectedFaculty.research}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}