import { useEffect, useRef, useState } from 'react';
import jagrutiPortraitImg from '../assets/jagruti-portrait.jpg';
import work1OpticCrm from '../assets/work-1-optic-crm.jpg';
import work2OpticFrontend from '../assets/work-2-optic-frontend.jpg';
import work3ShaktiMining from '../assets/work-3-shakti-mining.jpg';
import work4Ananda from '../assets/work-4-ananda.jpg';
import work5Khandesh from '../assets/work-5-khandesh.jpg';
import work6Vedant from '../assets/work-6-vedant.jpg';
import work7Naredco from '../assets/work-7-naredco.jpg';
import work8Goldsmith from '../assets/work-8-goldsmith.jpg';
import './home.css';

const YEARS = ['24', '25', '26'];

const HERO_SKILLS = [
  'Full Stack Development',
  'React.js',
  'Next.js',
  'Node.js',
  'Express.js',
  'Laravel',
  'CodeIgniter',
  'MySQL',
  'GitHub',
];

const PROJECTS = [
  {
    id: '01',
    title: 'Optic Gallery CRM',
    category: 'Optical Retail · Multi-Branch ERP',
    year: '2025',
    url: 'https://crm.ogeyewear.in/',
    summary:
      'Multi-branch optical retail management system with role-based access for super admins, branch admins, and staff — featuring customer prescription management, POS billing with PDF invoices, inventory, stock transfers, barcode workflows, and supplier payment tracking.',
    deliverables: ['Role-Based ERP', 'POS & PDF Invoices', 'Inventory & Barcodes', 'MySQL & REST APIs'],
    accent: '#262220',
    tagline: 'Multi-branch optical retail & POS ERP.',
    image: work1OpticCrm,
  },
  {
    id: '02',
    title: 'Optic Gallery Store',
    category: 'E-commerce Platform · Luxury Eyewear',
    year: '2025',
    url: 'https://ogeyewear.in/',
    summary:
      'Luxury eyewear e-commerce platform with dynamic product catalogs, prescription uploads, cart, wishlist, and checkout — integrated with Razorpay payments and backend APIs for product management, media uploads, and order-status tracking.',
    deliverables: ['Dynamic Catalog', 'Prescription Upload', 'Razorpay Checkout', 'Order Tracking APIs'],
    accent: '#3a3632',
    tagline: 'Crafted luxury eyewear commerce.',
    image: work2OpticFrontend,
  },
  {
    id: '03',
    title: 'Shakti Mining',
    category: 'Corporate Web Portal · Dynamic CMS',
    year: '2024',
    url: 'https://shaktimining.com/',
    summary:
      'Corporate portal and dynamic CMS for mining & crushing equipment with enquiry capture, supplier and career forms, file uploads, SEO-friendly pages, XML sitemap generation, PDF catalog downloads, and Excel report exports.',
    deliverables: ['Dynamic CMS', 'XML Sitemap & SEO', 'PDF Catalogs', 'Excel Exports'],
    accent: '#2e2b28',
    tagline: 'Corporate mining portal & automated reporting.',
    image: work3ShaktiMining,
  },
  {
    id: '04',
    title: 'Ananda Industries',
    category: 'Smart Home Automation · Luxury IoT',
    year: '2024',
    url: 'https://anandaindustries.in/',
    summary:
      'Responsive portal showcasing smart-home lighting and automation products, project galleries, and case studies — paired with a custom admin CMS for banners, products, categories, testimonials, gallery uploads, and enquiry email notifications.',
    deliverables: ['Responsive Portal', 'Admin CMS', 'Case Study Galleries', 'Email Notifications'],
    accent: '#23476b',
    tagline: 'Smart-home lighting & luxury automation.',
    image: work4Ananda,
  },
  {
    id: '05',
    title: 'Khandesh Rubtech',
    category: 'Manufacturing · Sustainable Materials',
    year: '2024',
    url: 'https://www.khandesh.in/',
    summary:
      'Corporate web experience for Khandesh Rubtech showcasing sustainable rubber & flooring solutions, application galleries, product categories, and customer enquiry workflows.',
    deliverables: ['Responsive UI', 'Product Categories', 'Application Showcase', 'Enquiry Capture'],
    accent: '#4a433d',
    tagline: 'Renewed strength in sustainable materials.',
    image: work5Khandesh,
  },
  {
    id: '06',
    title: 'Vedant Engineering',
    category: 'Industrial Automation · Hydraulics',
    year: '2024',
    url: 'https://vedantengineering.in/',
    summary:
      'Industrial engineering portal for hydraulic presses, testing machines, SPMs, and automation solutions — implementing admin CRUD modules, relational data management, SEO-friendly slugs, and customer inquiry notifications.',
    deliverables: ['Engineering Portal', 'Admin CRUD', 'Relational MySQL', 'SEO Slugs'],
    accent: '#3f3028',
    tagline: 'Industrial automation & hydraulic systems.',
    image: work6Vedant,
  },
  {
    id: '07',
    title: 'NAREDCO Nashik',
    category: 'Real Estate Association · Portal',
    year: '2024',
    url: 'https://naredconashik.in/',
    summary:
      'Official regional portal for NAREDCO Nashik featuring membership directories, activities, knowledge hub, news & updates, and clean architectural city visuals.',
    deliverables: ['Membership Portal', 'News & Updates', 'Knowledge Hub', 'Responsive Layout'],
    accent: '#2c3640',
    tagline: 'Strengthening real estate. Shaping Nashik.',
    image: work7Naredco,
  },
  {
    id: '08',
    title: 'Goldsmith Chocolate',
    category: 'Food & Luxury Brand · Web',
    year: '2024',
    url: 'https://goldsmithchocolate.com/',
    summary:
      'Rich editorial product showcase for Goldsmith Food Products crafting artisanal chocolate experiences, product ranges, and B2B partnership inquiries.',
    deliverables: ['Brand Showcase', 'Product Catalog', 'Partnership Inquiries', 'Custom Animations'],
    accent: '#2a1d17',
    tagline: 'Crafting beyond taste since 2003.',
    image: work8Goldsmith,
  },
];

const SERVICES = [
  {
    num: '01',
    title: 'Frontend Engineering',
    desc: 'Responsive, user-friendly interfaces built with React.js, Next.js, Vite, TypeScript, Tailwind CSS, and Bootstrap.',
    visualBg: 'linear-gradient(160deg, #3c352f 0%, #1c1a18 100%)',
    visualTag: 'React · Next.js · TypeScript',
    image: work2OpticFrontend,
  },
  {
    num: '02',
    title: 'Backend & APIs',
    desc: 'Scalable RESTful APIs, authentication, middleware, and MVC architecture using Node.js, Express.js, PHP, Laravel, and CodeIgniter.',
    visualBg: 'linear-gradient(160deg, #253b4d 0%, #161c22 100%)',
    visualTag: 'Node.js · Laravel · REST APIs',
    image: work6Vedant,
  },
  {
    num: '03',
    title: 'Database & Systems',
    desc: 'Relational database design, schema migrations, and role-based ERP/CRM workflows with MySQL, Sequelize ORM, and Eloquent ORM.',
    visualBg: 'linear-gradient(160deg, #4a3f37 0%, #1e1a17 100%)',
    visualTag: 'MySQL · Sequelize · Eloquent',
    image: work1OpticCrm,
  },
  {
    num: '04',
    title: 'Commerce & Tools',
    desc: 'End-to-end integrations with Razorpay payments, Resend API, Nodemailer, Multer, PDFKit, DomPDF, and Maatwebsite Excel.',
    visualBg: 'linear-gradient(160deg, #2e342d 0%, #181a17 100%)',
    visualTag: 'Razorpay · PDFKit · Excel',
    image: work3ShaktiMining,
  },
];

const EXPERIENCES = [
  { company: 'Think Digital', mark: 'TD', role: 'Full Stack Developer', period: 'Sep 2024 — Present · Nashik' },
  { company: 'Techgarner IT', mark: 'TG', role: 'Web Developer', period: 'Feb 2024 — Sep 2024 · Nashik' },
  { company: 'M.Sc. Science', mark: 'MSc', role: 'SNJB College, Pune University', period: '2022' },
  { company: 'B.Sc. Science', mark: 'BSc', role: 'SNJB College, Pune University', period: '2020' },
  { company: 'Java Technology', mark: 'Java', role: 'Advanced Diploma Certification', period: 'Certified' },
];

export default function Home({ onScrollStateChange, onNavigate }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [previewProject, setPreviewProject] = useState(PROJECTS[0]);
  const [hoveredExp, setHoveredExp] = useState(null);
  const [previewExp, setPreviewExp] = useState(EXPERIENCES[0]);
  const [heroPhase, setHeroPhase] = useState('enter'); // 'enter' -> 'rolling' -> 'exit' -> 'ready'
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [workExpand, setWorkExpand] = useState(0); // 0 -> 1 scroll progress for THE [collage] WORK
  const [cursorLabel, setCursorLabel] = useState('');
  const [cursorVisible, setCursorVisible] = useState(false);
  const cursorRef = useRef(null);
  const workIntroRef = useRef(null);

  // Exact 3-phase Hero animation: slow roll 2024 -> 2025 -> 2026, pause on 2026, then reveal name
  useEffect(() => {
    const t1 = setTimeout(() => setHeroPhase('rolling'), 600);
    const t2 = setTimeout(() => setHeroPhase('exit'), 3450);
    const t3 = setTimeout(() => setHeroPhase('ready'), 3950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  // Cycle through the 9 skills one-by-one once hero is ready
  useEffect(() => {
    if (heroPhase !== 'ready') return;
    const interval = setInterval(() => {
      setActiveSkillIdx((prev) => (prev + 1) % HERO_SKILLS.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [heroPhase]);

  // Track vertical scroll progress & active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;

      const sections = document.querySelectorAll('[data-section]');
      let current = 'hero';
      const triggerLine = scrollTop + window.innerHeight * 0.35;

      sections.forEach((sec) => {
        if (sec.offsetTop <= triggerLine) {
          current = sec.getAttribute('data-section');
        }
      });

      onScrollStateChange?.({ progress, activeSection: current });

      // Calculate THE [collage] WORK sticky scroll progress (0 -> 1)
      if (workIntroRef.current) {
        const rect = workIntroRef.current.getBoundingClientRect();
        const scrollable = workIntroRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const raw = -rect.top / scrollable;
          setWorkExpand(Math.min(1, Math.max(0, raw)));
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onScrollStateChange]);

  // IntersectionObserver for scroll-triggered & curtain image reveals
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    const revealIfInView = () => {
      const vh = window.innerHeight;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.96) {
          el.classList.add('is-revealed');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '40px 0px 40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    revealIfInView();
    window.addEventListener('scroll', revealIfInView, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealIfInView);
    };
  }, []);

  // Subtle editorial custom cursor on desktop
  useEffect(() => {
    const moveCursor = (e) => {
      if (window.innerWidth <= 820) return;
      if (!cursorVisible) setCursorVisible(true);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    const hideCursor = () => setCursorVisible(false);

    window.addEventListener('mousemove', moveCursor, { passive: true });
    document.addEventListener('mouseleave', hideCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', hideCursor);
    };
  }, [cursorVisible]);

  return (
    <>
      {/* Custom Editorial Cursor */}
      <div
        ref={cursorRef}
        className={`editorial-cursor ${cursorVisible ? 'is-visible' : ''} ${cursorLabel ? 'has-label' : ''
          }`}
        aria-hidden="true"
      >
        {cursorLabel && <span className="cursor-text">{cursorLabel}</span>}
      </div>

      <main className="vertical-page" aria-label="Portfolio sections">
        {/* SECTION 0: HERO / LOADING (EXACT KHANHNGUYEN SEQUENCE) */}
        <section
          id="hero"
          data-section="hero"
          className={`section section-hero phase-${heroPhase}`}
        >
          <div className="section-inner hero-stage">
            {/* Phase 1 & 2: Giant 2013 -> 2026 Rolling Counter */}
            <div className="hero-year-stage" aria-hidden="true">
              <div className="hero-year-clip">
                <div className="hero-year-digits">
                  <span className="hero-year-prefix">20</span>
                  <div className="hero-year-reel-window">
                    <div className="hero-year-reel">
                      {YEARS.map((yr) => (
                        <span key={yr} className="hero-year-num">
                          {yr}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="hero-journey-clip">
                <p className="hero-journey-caption">A journey through years of design</p>
              </div>
            </div>

            {/* Phase 3: Giant Uppercase Editorial Name + Meta */}
            <div className="hero-final-stage">
              <div className="hero-top-row">
                <div className="hero-name-col">
                  <h1 className="hero-display-name" data-hero-name>
                    <span className="name-line-mask">
                      <span className="name-line-text">JAGRUTI</span>
                    </span>
                    <span className="name-line-mask">
                      <span className="name-line-text">JADHAV</span>
                    </span>
                  </h1>

                  <div className="hero-role-strip">
                    <span className="hero-role-line" aria-hidden="true" />
                    <div className="hero-skill-ticker" aria-live="polite">
                      <span key={HERO_SKILLS[activeSkillIdx]} className="hero-skill-active">
                        {HERO_SKILLS[activeSkillIdx]}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="hero-right-panel">
                  <p className="hero-top-bio">
                    Full Stack Developer based in Nashik, India — building scalable web apps,
                    multi-branch ERPs, and luxury e-commerce with React.js, Next.js, Node.js, and
                    Laravel.
                  </p>
                  <div className="hero-stack-pills">
                    {HERO_SKILLS.map((tech, idx) => (
                      <span
                        key={tech}
                        className={`hero-stack-pill ${
                          idx === activeSkillIdx ? 'is-highlighted' : ''
                        }`}
                        style={{ '--pill-delay': `${0.3 + idx * 0.14}s` }}
                        onMouseEnter={() => setActiveSkillIdx(idx)}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="hero-cta-link"
                    onClick={() => onNavigate?.('works')}
                  >
                    <span>Explore Selected Work</span>
                    <span className="hero-cta-arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <div className="hero-bottom-meta">
                <div className="hero-meta-col">
                  <span>Nashik, Maharashtra</span>
                  <span>India</span>
                </div>

                <div className="hero-meta-col hero-meta-center">
                  <span>2 Years Experience</span>
                  <span>Open for opportunities</span>
                </div>

                <button
                  type="button"
                  className="hero-scroll-trigger"
                  onClick={() => onNavigate?.('about')}
                >
                  <span>SCROLL</span>
                  <span className="scroll-arrow">↓</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: CHAPTER I — QUICK INTRO (VIDEO 00:05-00:07) */}
        <section id="about" data-section="about" className="section section-about">
          <div className="section-inner chapter-one-grid">
            <div className="chapter-one-left">
              <span className="chapter-one-heading" data-reveal>
                CHAPTER I
              </span>
              <p className="chapter-one-beyond" data-reveal style={{ '--delay': '0.15s' }}>
                Education: M.Sc. &amp; B.Sc. (SNJB College, Pune University) · Advanced Diploma in
                Java Technology.
              </p>
            </div>

            <div className="chapter-one-main">
              <div className="chapter-one-intro-block" data-reveal style={{ '--delay': '0.08s' }}>
                <span className="quick-intro-label">QUICK INTRO</span>
                <h2 className="editorial-heading">
                  Hi, I’m Jagruti Jadhav — a Full Stack Developer with 2 years of experience
                  building responsive UIs, RESTful APIs, ERP systems, and e-commerce platforms.
                </h2>
              </div>

              <div className="chapter-one-bottom-row">
                <div className="chapter-one-quote-col" data-reveal style={{ '--delay': '0.16s' }}>
                  <blockquote className="editorial-quote">
                    “Scalable systems.
                    <br />
                    User-friendly craft.”
                  </blockquote>
                  <button
                    type="button"
                    className="more-about-link"
                    onClick={() => onNavigate?.('works-intro')}
                  >
                    <span>Explore my projects</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                {/* Curtain Image Shell Reveal matching video 00:06 */}
                <div className="about-image-shell" data-reveal style={{ '--delay': '0.12s' }}>
                  <div className="about-image-card">
                    <img
                      src={jagrutiPortraitImg}
                      alt="Jagruti Jadhav"
                      className="about-image-photo"
                    />
                  </div>
                  <div className="reveal-image-overlay" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2A: THE [CENTER-SPLIT COLLAGE] WORK (EXACT VIDEO 00:10 -> 00:00) */}
        <section
          id="works-intro"
          ref={workIntroRef}
          data-section="works"
          className="section-work-showcase"
        >
          <div className="work-showcase-sticky">
            <div className="work-showcase-stage">
              <span className="showcase-word showcase-word-left">THE</span>

              <div
                className="showcase-collage-window"
                style={{
                  width: `${Math.min(1, workExpand * 1.45) * 100}vw`,
                  height: `${24 + Math.min(1, workExpand * 1.45) * 70}vh`,
                  opacity: workExpand > 0.02 ? 1 : 0,
                }}
              >
                <div className="collage-columns">
                  {/* Column 1: 1st Optic CRM, 4th Ananda, 7th NAREDCO */}
                  <div
                    className="collage-col"
                    style={{ transform: `translate3d(0, ${-workExpand * 45}px, 0)` }}
                  >
                    <a
                      href="https://crm.ogeyewear.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="collage-tile tile-photo"
                    >
                      <img src={work1OpticCrm} alt="Optic Gallery CRM" className="collage-tile-img" />
                      <span className="tile-visit-pill">Optic CRM ↗</span>
                    </a>
                    <a
                      href="https://anandaindustries.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="collage-tile tile-photo"
                    >
                      <img src={work4Ananda} alt="Ananda Industries" className="collage-tile-img" />
                      <span className="tile-visit-pill">Ananda Industries ↗</span>
                    </a>
                    <a
                      href="https://naredconashik.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="collage-tile tile-photo"
                    >
                      <img src={work7Naredco} alt="NAREDCO Nashik" className="collage-tile-img" />
                      <span className="tile-visit-pill">NAREDCO Nashik ↗</span>
                    </a>
                  </div>

                  {/* Column 2: 2nd Optic Frontend, 5th Khandesh, 8th Goldsmith */}
                  <div
                    className="collage-col"
                    style={{ transform: `translate3d(0, ${(workExpand - 0.4) * 40}px, 0)` }}
                  >
                    <a
                      href="https://ogeyewear.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="collage-tile tile-photo"
                    >
                      <img src={work2OpticFrontend} alt="Optic Gallery Store" className="collage-tile-img" />
                      <span className="tile-visit-pill">Optic Eyewear ↗</span>
                    </a>
                    <a
                      href="https://www.khandesh.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="collage-tile tile-photo"
                    >
                      <img src={work5Khandesh} alt="Khandesh Rubtech" className="collage-tile-img" />
                      <span className="tile-visit-pill">Khandesh ↗</span>
                    </a>
                    <a
                      href="https://goldsmithchocolate.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="collage-tile tile-photo"
                    >
                      <img src={work8Goldsmith} alt="Goldsmith Chocolate" className="collage-tile-img" />
                      <span className="tile-visit-pill">Goldsmith ↗</span>
                    </a>
                  </div>

                  {/* Column 3: 3rd Shakti Mining, 6th Vedant, Think Digital / Ace Auto Spa */}
                  <div
                    className="collage-col"
                    style={{ transform: `translate3d(0, ${-workExpand * 55}px, 0)` }}
                  >
                    <a
                      href="https://shaktimining.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="collage-tile tile-photo"
                    >
                      <img src={work3ShaktiMining} alt="Shakti Mining" className="collage-tile-img" />
                      <span className="tile-visit-pill">Shakti Mining ↗</span>
                    </a>
                    <a
                      href="https://vedantengineering.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="collage-tile tile-photo"
                    >
                      <img src={work6Vedant} alt="Vedant Engineering" className="collage-tile-img" />
                      <span className="tile-visit-pill">Vedant Engineering ↗</span>
                    </a>
                    <div className="collage-tile tile-dark">
                      <span className="tile-tag">More Live Work</span>
                      <div className="tile-extra-links">
                        <a href="https://thinkdigitalindia.in/" target="_blank" rel="noreferrer">
                          Think Digital ↗
                        </a>
                        <a href="https://aceautospa.com/" target="_blank" rel="noreferrer">
                          Ace Auto Spa ↗
                        </a>
                      </div>
                      <span className="tile-title">8+ Live Portals</span>
                    </div>
                  </div>
                </div>
              </div>

              <span className="showcase-word showcase-word-right">WORK</span>
            </div>
          </div>
        </section>

        {/* SECTION 2B: CHAPTER II — SPLIT WIREFRAME PREVIEW + MASKED LIST (VIDEO 00:03-00:06) */}
        <section id="works" data-section="works" className="section section-works">
          <div className="section-inner chapter-two-grid">
            {/* Left Column: CHAPTER II + Wireframe/Live Preview Box */}
            <div className="chapter-two-left">
              <div className="chapter-two-title" data-reveal>
                <span className="chapter-two-heading">CHAPTER II</span>
              </div>

              <div
                className={`wireframe-preview-box ${hoveredProject ? 'has-preview' : ''}`}
                onClick={() => hoveredProject && setSelectedProject(hoveredProject)}
              >
                <svg
                  className="wireframe-cross"
                  viewBox="0 0 320 180"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line x1="0" y1="0" x2="320" y2="180" stroke="currentColor" strokeWidth="1" />
                </svg>

                <div
                  className={`wireframe-active-preview ${hoveredProject ? 'is-visible' : ''}`}
                  style={{ backgroundColor: previewProject.accent }}
                >
                  <img
                    src={previewProject.image}
                    alt={previewProject.title}
                    className="preview-bg-photo"
                  />
                  <div className="preview-bg-scrim" />
                  <div className="preview-card-top">
                    <span>Case Study {previewProject.id}</span>
                    <span>{previewProject.year}</span>
                  </div>
                  <div className="preview-card-bottom">
                    <span>{previewProject.title}</span>
                    <span className="preview-open-hint">Open ↗</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: RELATED WORK + Masked Slide-Up List + Footnote */}
            <div className="chapter-two-right">
              <span className="related-work-label" data-reveal>
                RELATED WORK
              </span>

              <div className="work-list" data-work-list>
                {PROJECTS.map((project) => {
                  const isHovered = hoveredProject?.id === project.id;
                  const isDimmed = Boolean(hoveredProject && !isHovered);
                  return (
                    <article
                      key={project.id}
                      className={`work-list-item ${isHovered ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''
                        }`}
                      onMouseEnter={() => {
                        setHoveredProject(project);
                        setPreviewProject(project);
                        setCursorLabel('VIEW');
                      }}
                      onMouseLeave={() => {
                        setHoveredProject(null);
                        setCursorLabel('');
                      }}
                      onClick={() => setSelectedProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                    >
                      <div className="work-item-mask">
                        <h3 className="work-item-name">{project.title}</h3>
                      </div>

                      <div className="work-item-right">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="work-item-live-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Live Site
                        </a>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="work-item-arrow"
                          aria-label={`Open ${project.title} live website`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          ↗
                        </a>
                      </div>

                      <span className="work-hover-line" aria-hidden="true" />
                    </article>
                  );
                })}
              </div>

              <div className="works-bottom-bar" data-reveal style={{ '--delay': '0.25s' }}>
                <button
                  type="button"
                  className="view-all-work-btn"
                  onClick={() => setSelectedProject(PROJECTS[0])}
                >
                  <span>View All Work</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: CHAPTER III — WHAT I DO? (4-COLUMN HOVER PILLARS, VIDEO 00:00-00:02) */}
        <section id="services" data-section="services" className="section section-services">
          <div className="section-inner">
            <div className="services-top-header" data-reveal>
              <div className="services-top-left">
                <span className="chapter-tag">CHAPTER III</span>
                <span className="chapter-sub">Technical Skills</span>
              </div>
              <h2 className="services-intro-copy">
                Delivering scalable, maintainable, and user-friendly full stack web solutions.
              </h2>
            </div>

            <div className="services-pillars">
              {SERVICES.map((srv, index) => (
                <div
                  key={srv.num}
                  className="service-pillar"
                  data-reveal
                  style={{ '--delay': `${0.06 + index * 0.08}s` }}
                >
                  <div
                    className="service-pillar-bg"
                    style={{ background: srv.visualBg }}
                    aria-hidden="true"
                  >
                    <img src={srv.image} alt="" className="service-pillar-photo" />
                    <div className="service-pillar-scrim" />
                    <span className="service-pillar-bg-tag">{srv.visualTag}</span>
                  </div>

                  <span className="service-pillar-num">{srv.num}</span>

                  <div className="service-pillar-body">
                    <h3 className="service-pillar-title">{srv.title}</h3>
                    <p className="service-pillar-desc">{srv.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: CHAPTER IV — SELECTED EXPERIENCES (FLOATING LOGO CARD + DIMMING, VIDEO 00:03-00:06) */}
        <section id="experience" data-section="experience" className="section section-experience">
          <div className="section-inner chapter-four-grid">
            <div className="chapter-four-left">
              <span className="chapter-four-heading" data-reveal>
                CHAPTER IV
              </span>

              <p className="chapter-four-footnote" data-reveal style={{ '--delay': '0.15s' }}>
                WORK SPANNING BRANDS, PRODUCTS,
                <br />
                AND DIGITAL TEAMS.
              </p>
            </div>

            <div className="chapter-four-right">
              <span className="selected-exp-label" data-reveal>
                SELECTED EXPERIENCES
              </span>

              <div className="exp-interactive-wrap">
                {/* Floating White Brand Mark Card (Video 00:04-00:06) */}
                <div
                  className={`exp-floating-card ${hoveredExp ? 'is-visible' : ''}`}
                  aria-hidden="true"
                >
                  <span className="exp-card-mark">{previewExp.mark}</span>
                  <div className="exp-card-meta">
                    <span className="exp-card-role">{previewExp.role}</span>
                    <span className="exp-card-period">{previewExp.period}</span>
                  </div>
                </div>

                <div className="experience-list">
                  {EXPERIENCES.map((exp) => {
                    const isHovered = hoveredExp?.company === exp.company;
                    const isDimmed = Boolean(hoveredExp && !isHovered);
                    return (
                      <div
                        key={exp.company}
                        className={`exp-item ${isHovered ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''
                          }`}
                        onMouseEnter={() => {
                          setHoveredExp(exp);
                          setPreviewExp(exp);
                        }}
                        onMouseLeave={() => setHoveredExp(null)}
                      >
                        <span className="exp-item-name">{exp.company}</span>
                        <span className="exp-item-mobile-meta">
                          {exp.role} · {exp.period}
                        </span>
                      </div>
                    );
                  })}
                  <div className={`exp-item is-more ${hoveredExp ? 'is-dimmed' : ''}`}>
                    <span className="exp-item-name">And more</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* CASE STUDY MODAL */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <span className="chapter-tag">
                Case Study {selectedProject.id} · {selectedProject.year}
              </span>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
              >
                Close ✕
              </button>
            </div>
            <div className="modal-image-wrap">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="modal-image"
              />
            </div>
            <h2 className="modal-title">{selectedProject.title}</h2>
            <p className="modal-category">{selectedProject.category}</p>
            <p className="modal-summary">{selectedProject.summary}</p>
            <div className="modal-deliverables">
              <span className="meta-label">Deliverables</span>
              <div className="deliverable-tags">
                {selectedProject.deliverables.map((item) => (
                  <span key={item} className="deliverable-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {selectedProject.url && (
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noreferrer"
                className="modal-live-btn"
              >
                <span>Visit Live Website</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
