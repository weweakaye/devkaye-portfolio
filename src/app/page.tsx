
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useMotionValue, useSpring } from "motion/react";
import BackgroundEffects from "@/components/BackgroundEffects";
import PortfolioAssistant from "@/components/PortfolioAssistant";
import {
  Award,
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Globe,
  AtSign,
  Menu,
  Sparkles,
  X,
  Mail,
  Phone,
} from "lucide-react";

const sections = [
  "About",
  "Resume",
  "Projects",
  "Certifications",
  "Skills",
  "Contact",
  "Socials",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeResumeTab, setActiveResumeTab] = useState("summary");
  const [activeSection, setActiveSection] = useState("home");
  const [idFlipped, setIdFlipped] = useState(false);


useEffect(() => {
  const sectionIds = [
    "home",
    ...sections.map((section) => section.toLowerCase()),
  ];

  function updateActiveSection() {
    const activationLine = 180;
    let currentSection = "home";

    for (const id of sectionIds) {
      const element = document.getElementById(id);

      if (element && element.getBoundingClientRect().top <= activationLine) {
        currentSection = id;
      }
    }

    // Make sure the final section activates near the bottom of the page.
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 10;

    if (atBottom) {
      currentSection = "socials";
    }

    setActiveSection(currentSection);
  }

  updateActiveSection();

  window.addEventListener("scroll", updateActiveSection, {
    passive: true,
  });

  window.addEventListener("resize", updateActiveSection);

  return () => {
    window.removeEventListener("scroll", updateActiveSection);
    window.removeEventListener("resize", updateActiveSection);
  };
}, []);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 25 });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  }

  return (
  <main
    onMouseMove={handleMouseMove}
    className="portfolio-shell min-h-screen"
  >
    <BackgroundEffects />

    <motion.div
      className="mouse-glow"
      style={{ left: smoothX, top: smoothY }}
    />

      <nav className="nav-bar">
        <a href="#home" className="brand">
  <span className="brand-icon brand-logo-frame">
    <img src="/images/devkaye-k-logo.png" alt="DEVKAYE" />
  </span>
  <span>DEV<span className="purple-text">KAYE</span></span>
</a>

        
<div className="desktop-nav">
  <a
    href="#home"
    className={activeSection === "home" ? "active" : ""}
  >
    Home
  </a>

  {sections.map((section) => {
    const id = section.toLowerCase();

    return (
      <a
        key={section}
        href={`#${id}`}
        className={activeSection === id ? "active" : ""}
      >
        {section}
      </a>
    );
  })}
</div>


        <a href="#contact" className="nav-cta">
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>

        <button
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-nav">
          {["Home", ...sections].map((section) => (
            <a
              key={section}
              href={`#${section.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {section}
            </a>
          ))}
        </div>
      )}

      <section id="home" className="hero-section">
        <div className="hero-copy">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="status-dot" />
            WELCOME TO MY PORTFOLIO
          </motion.div>

          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            COMPUTER SCIENCE STUDENT
          </motion.p>

          
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            Hello, I&apos;m
            <br />
            <span className="gradient-text">KAYE ANN</span>
            <span className="purple-text">.</span>
            <br />
            <span className="hero-title-subtext">
              Developer in progress. Creative by nature.
            </span>
          </motion.h1>


          
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            I&apos;m Kaye Ann Joy Oquindo, a Computer Science student
            at Pamantasan ng Cabuyao. I enjoy building web
            applications, exploring computer vision, and
            developing interactive projects with Unity.

            I also have an interest in visual design, which
            allows me to approach technology from both
            technical and creative perspectives.
          </motion.p>


          <motion.div
  className="hero-actions"
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.7 }}
>
  <a
    className="primary-button"
    href="/Kaye-Ann-Joy-Oquindo-CV.pdf"
    download
  >
    Download CV <ArrowDown size={17} />
  </a>

  <a className="secondary-button" href="#projects">
    Explore my work <ArrowUpRight size={17} />
  </a>
</motion.div>

          <div className="hero-bottom-note">
            <Sparkles size={15} />
            <span>CODE · DESIGN · EXPERIMENT · LEARN</span>
          </div>
        </div>

        <motion.div
          className="id-hanging-stage"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <motion.div
            className="id-drag-area"
            drag
            dragMomentum={false}
            dragElastic={0.12}
            dragSnapToOrigin
            dragTransition={{ bounceStiffness: 170, bounceDamping: 18 }}
            whileDrag={{ scale: 1.01, cursor: "grabbing" }}
          >
            <motion.div
              className="id-swing-group"
              animate={{ rotate: [0, -2.2, 0, 2.2, 0] }}
              transition={{
                rotate: {
                  duration: 6.8,
                  repeat: Infinity,
                  ease: [0.37, 0, 0.63, 1],
                },
              }}
            >
              <div className="id-lanyard" aria-hidden="true">
                <span className="id-lanyard-fold" />
                <span className="id-lanyard-webbing">
                  <span>DEVKAYE</span>
                </span>
                <span className="id-lanyard-crimp" />
                <span className="id-lanyard-hook" />
              </div>

              <div
                className={`id-card-flipper ${idFlipped ? "is-flipped" : ""}`}
                onClick={() => setIdFlipped((current) => !current)}
                role="button"
                aria-label="Developer identification card. Activate to view the reverse side."
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setIdFlipped((current) => !current);
                  }
                }}
              >
                <div className="id-face id-front">
                  <div className="id-card-edge-label">PERSONNEL ACCESS · DK-001</div>
                  <div className="id-card-topline">
                    <img src="/images/devkaye-k-logo.png" alt="DEVKAYE logo" />
                    <span>CREATIVE DEVELOPER<br /><strong>IDENTIFICATION</strong></span>
                  </div>
                  <div className="id-front-photo-wrap">
                    <img
                      src="/images/Formal_Picture.png"
                      alt="Kaye Ann Joy B. Oquindo"
                      className="id-front-photo"
                    />
                  </div>
                  <div className="id-front-info">
                    <span className="id-small-label">THIS CARD BELONGS TO</span>
                    <h2>KAYE ANN JOY</h2>
                    <h3>OQUINDO</h3>
                    <p>BS COMPUTER SCIENCE</p>
                  </div>
                  <div className="id-front-bottom">
                    <span>DEVKAYE</span>
                    <span>CREATIVE MIND. LOGICAL CODE.</span>
                  </div>
                  <span className="id-front-microprint">DK / KAYE ANN JOY OQUINDO / 2026</span>
                  <div className="id-shine" />
                </div>

                <div className="id-face id-back">
                  <div className="id-back-edge-label">REVERSE SIDE · AUTHENTICATION</div>
                  <div className="id-back-heading">
                    <span className="id-back-logo">K.</span>
                    <div><strong>ACCESS GRANTED</strong><span>DEVELOPER PROFILE</span></div>
                    <span className="id-access-dot" />
                  </div>
                  <p className="id-back-manifesto">CREATIVE MIND. LOGICAL CODE.<br />BUILDING IDEAS INTO REALITY.</p>
                  <div className="id-back-details">
                    <div><span>DEVELOPER ID</span><strong>DK-001</strong></div>
                    <div><span>GITHUB</span><strong>WEWEAKAYE</strong></div>
                  </div>
                  <div className="id-chip-row">
                    <span className="id-chip"><i /><i /><i /><i /></span>
                    <span className="id-chip-caption">SECURE CREATIVE ACCESS</span>
                  </div>
                  <div className="id-tech-list">
                    <span>TECHNOLOGY INTERESTS</span>
                    <p>WEB DEVELOPMENT · PYTHON · AI · UNITY</p>
                  </div>
                  <div className="id-barcode"><div /><span>DK001-KAYE-DEV</span></div>
                  <div className="id-back-footer"><span>PROPERTY OF DEVKAYE</span><span>✦ 2026</span></div>
                  <div className="id-shine" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        <div className="hero-decoration decoration-one">✳</div>
        <div className="hero-decoration decoration-two">✦</div>
        
      </section>

      
<section id="about" className="content-section about-section">
  <SectionHeading
    number="01"
    label="GET TO KNOW ME"
    title="More than just code."
  />

  <motion.div
    className="about-photo-gallery"
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
  >
    {[
      { number: "01", file: "about-1.jpg", label: "A glimpse of me" },
      { number: "02", file: "about-2.jpg", label: "My journey" },
      { number: "03", file: "about-3.jpg", label: "Beyond the screen" },
    ].map((photo, index) => (
      <motion.div
        key={photo.number}
        className={`about-photo-card about-photo-card-${index + 1}`}
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        
      <div className="about-photo-placeholder">
        <img
          src={`/images/about/${photo.file}`}
          alt={photo.label}
          className="about-photo-image"
        />
      </div>

        <div className="about-photo-caption">
          <span>{photo.label}</span>
          <ArrowUpRight size={17} />
        </div>
      </motion.div>
    ))}
  </motion.div>

  <div className="about-story-grid">
    <motion.article
      className="about-story-card glass-card"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65 }}
    >
      <div className="about-story-heading">
        <span className="about-story-icon">
          <Sparkles size={22} />
        </span>
        <div>
          <span className="muted-label">01 / THE PERSON</span>
          <h3>Who I Am</h3>
        </div>
      </div>

      <p>
        I&apos;m Kaye Ann Joy Oquindo, a fourth-year Computer
        Science student at the University of Cabuyao. I&apos;m
        someone who enjoys learning through experience, exploring
        new ideas, and finding ways to turn concepts into something
        useful.
      </p>

      <p>
        My journey in Computer Science has allowed me to explore
        different areas of technology while developing my technical,
        creative, and problem-solving skills. I&apos;m still
        discovering which areas interest me most, and I see every
        project as an opportunity to learn and improve.
      </p>
    </motion.article>

    <motion.article
      className="about-story-card glass-card"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: 0.12 }}
    >
      <div className="about-story-heading">
        <span className="about-story-icon">
          <Code2 size={22} />
        </span>
        <div>
          <span className="muted-label">02 / MY WORK</span>
          <h3>What I Do</h3>
        </div>
      </div>

      <p>
        I work on projects involving web development, computer
        vision, machine learning, and game development. Using
        technologies such as PHP, Laravel, Python, OpenCV, and
        Unity, I apply what I learn in class to academic projects
        and practical applications.
      </p>

      <p>
        I&apos;ve also worked on research involving gesture-based
        game control using computer vision and deep learning.
        I&apos;m interested in continuing to develop my skills in
        software development and exploring how intelligent systems
        can be applied to real-world problems.
      </p>

      <div className="about-tech-tags">
        <span>PHP</span>
        <span>Laravel</span>
        <span>Python</span>
        <span>OpenCV</span>
        <span>Unity</span>
        <span>Machine Learning</span>
      </div>
    </motion.article>
  </div>
</section>


      
<section id="resume" className="content-section resume-section">
  <SectionHeading
    number="02"
    label="MY JOURNEY"
    title="Resume & experience."
  />

  <div className="resume-intro">
    <p>
      A look at my academic background, experience, projects,
      and continuous growth in technology.
    </p>
    <span className="resume-status">
      <span className="status-dot" />
      COMPUTER SCIENCE · 2023–PRESENT
    </span>
  </div>

  <div className="resume-layout">
    <div className="resume-tabs" role="tablist" aria-label="Resume categories">
      {[
        { id: "summary", number: "01", label: "Summary" },
        { id: "experience", number: "02", label: "Experience" },
        { id: "projects", number: "03", label: "Projects" },
        { id: "education", number: "04", label: "Education" },
        { id: "credentials", number: "05", label: "Credentials" },
      ].map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={activeResumeTab === tab.id}
          className={`resume-tab ${
            activeResumeTab === tab.id ? "active" : ""
          }`}
          onClick={() => setActiveResumeTab(tab.id)}
        >
          <span className="resume-tab-number">{tab.number}</span>
          <span>{tab.label}</span>
          <ArrowUpRight size={16} />
        </button>
      ))}
    </div>

    <div className="resume-panel glass-card" role="tabpanel">
      <motion.div
        key={activeResumeTab}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {activeResumeTab === "summary" && (
          <div className="resume-content">
            <span className="muted-label">01 / PROFESSIONAL PROFILE</span>
            <h3>Career Summary</h3>
            <p>
              Motivated and detail-oriented Bachelor of Science in
              Computer Science student seeking an OJT opportunity to
              apply academic knowledge in programming, software
              development, and database management. Eager to gain
              hands-on industry experience, strengthen technical
              skills, and contribute to team projects while learning
              from experienced professionals. Adaptable, collaborative,
              and committed to continuous learning and professional
              growth.
            </p>

            <div className="resume-highlight-grid">
              <div>
                <Code2 size={20} />
                <strong>Technical Growth</strong>
                <span>Programming & software development</span>
              </div>
              <div>
                <Sparkles size={20} />
                <strong>Continuous Learning</strong>
                <span>Adaptability & collaboration</span>
              </div>
            </div>
          </div>
        )}

        
{activeResumeTab === "experience" && (
  <div className="resume-content">
    <span className="muted-label">02 / EXPERIENCE</span>
    <h3>Where I've contributed.</h3>

    <div className="resume-timeline">

      <article className="resume-entry">
        <span className="resume-entry-dot" />
        <span className="resume-date">
          JAN 2026 — MAY 2026
        </span>
        <h4>Founding CEO & Project Lead</h4>
        <span className="resume-organization">
          Centriville
        </span>
        <p>
          Led the development and product strategy of a
          student-focused study time tracking platform
          that gamifies productivity through virtual
          city-building. Formulated the business strategy,
          Lean Canvas, and target market analysis while
          coordinating product design, development, and
          user engagement.
        </p>
      </article>

      <article className="resume-entry">
        <span className="resume-entry-dot" />
        <span className="resume-date">
          2025 — PRESENT
        </span>
        <h4>Layout Artist</h4>
        <span className="resume-organization">
          PnC's the Herald · PnC's Official Student Publication
        </span>
        <p>
          Designs publication layouts and graphical assets
          for university releases and digital media.
          Collaborates with student journalists, editors,
          and photojournalists to prepare articles,
          features, and social media graphics.
        </p>
      </article>

      <article className="resume-entry">
        <span className="resume-entry-dot" />
        <span className="resume-date">
          2025 — PRESENT
        </span>
        <h4>Creatives Committee Member</h4>
        <span className="resume-organization">
          Association of Computer Science Students (ACSS)
        </span>
        <p>
          Produces publication materials, event publicity
          graphics, and visual design assets for
          departmental workshops and organization events.
          Participates in technical workshops, coding
          bootcamps, and peer-led learning sessions.
        </p>
      </article>

      <article className="resume-entry">
        <span className="resume-entry-dot" />
        <span className="resume-date">
          PRESENT
        </span>
        <h4>Layout Artist</h4>
        <span className="resume-organization">
          Cabuyao Youth Respondents (CYC)
        </span>
        <p>
          Designs visual layouts, publication materials,
          and digital graphics for youth-focused news
          and community announcements. Collaborates with
          writers, correspondents, and advisers.
        </p>
      </article>

    </div>
  </div>
)}


        {activeResumeTab === "projects" && (
          <div className="resume-content">
            <span className="muted-label">03 / SELECTED PROJECTS</span>
            <h3>Things I've worked on.</h3>

            <div className="resume-project-list">
              <article className="resume-project-item">
                <span className="resume-project-icon">
                  <Code2 size={22} />
                </span>
                <div>
                  <span className="resume-date">JAN — OCT 2026</span>
                  <h4>MUTED — Gesture-Driven Game Control System</h4>
                  <p>
                    Thesis project exploring real-time hand gesture
                    game control using computer vision and machine
                    learning, including CNN and CNN-GRU models.
                  </p>
                  <div className="resume-tags">
                    <span>Computer Vision</span>
                    <span>Deep Learning</span>
                    <span>Gesture Recognition</span>
                  </div>
                </div>
              </article>

              <article className="resume-project-item">
                <span className="resume-project-icon">
                  <Code2 size={22} />
                </span>
                <div>
                  <span className="resume-date">SEP 2025 — NOV 2026</span>
                  <h4>Hospital Information Management System</h4>
                  <p>
                    Academic project focused on organizing hospital
                    information, developing system functionality,
                    managing records, and applying database concepts.
                  </p>
                  <div className="resume-tags">
                    <span>Database Management</span>
                    <span>Software Development</span>
                  </div>
                </div>
              </article>

              <article className="resume-project-item">
                <span className="resume-project-icon">
                  <Code2 size={22} />
                </span>
                <div>
                  <span className="resume-date">JUN — OCT 2026</span>
                  <h4>3D AI-Based Game · Unity</h4>
                  <p>
                    Developed a 3D game using Unity and C#, with
                    character and camera controls, AI agents,
                    waypoint navigation, player detection, and
                    obstacle avoidance.
                  </p>
                  <div className="resume-tags">
                    <span>Unity</span>
                    <span>C#</span>
                    <span>Game Development</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        )}

        {activeResumeTab === "education" && (
          <div className="resume-content">
            <span className="muted-label">04 / EDUCATION</span>
            <h3>My academic journey.</h3>

            <div className="resume-timeline">
              <article className="resume-entry">
                <span className="resume-entry-dot" />
                <span className="resume-date">
                  AUG 2023 — EXPECTED 2027
                </span>
                <h4>Bachelor of Science in Computer Science</h4>
                <span className="resume-organization">
                  Pamantasan ng Cabuyao · City of Cabuyao, Laguna
                </span>
              </article>

              <article className="resume-entry">
                <span className="resume-entry-dot" />
                <span className="resume-date">AUG 2021 — JUN 2023</span>
                <h4>Senior High School · ESTEM</h4>
                <span className="resume-organization">
                  University of Cabuyao · City of Cabuyao, Laguna
                </span>
              </article>

              <article className="resume-entry">
                <span className="resume-entry-dot" />
                <span className="resume-date">JUN 2017 — JUN 2021</span>
                <h4>Junior High School</h4>
                <span className="resume-organization">
                  Southville 1 Integrated National High School
                </span>
              </article>

              <article className="resume-entry">
                <span className="resume-entry-dot" />
                <span className="resume-date">JUN 2011 — MAY 2016</span>
                <h4>Elementary</h4>
                <span className="resume-organization">
                  Southville 1 Elementary School
                </span>
              </article>
            </div>
          </div>
        )}

        
{activeResumeTab === "credentials" && (
  <div className="resume-content">
    <span className="muted-label">05 / CREDENTIALS</span>
    <h3>Certifications & credentials.</h3>
    <p className="credentials-description">
      A record of my technical training, digital badges,
      and continuous learning in technology.
    </p>

    <div className="credentials-group">
      <div className="credentials-group-heading">
        <span>01</span>
        <h4>Verified Digital Badges</h4>
      </div>

      <div className="credentials-grid">
        {[
          {
            title: "Computer Hardware Basics",
            issuer: "Cisco Networking Academy",
            date: "October 29, 2026",
          },
          {
            title: "Data Analytics Essentials",
            issuer: "Cisco Networking Academy",
            date: "October 28, 2026",
          },
          {
            title: "Ethical Hacker",
            issuer: "Cisco Networking Academy",
            date: "September 27, 2026",
          },
          {
            title: "Introduction to Cybersecurity",
            issuer: "Cisco Networking Academy",
            date: "October 29, 2026",
          },
        ].map((item, index) => (
          <article className="credential-text-card" key={item.title}>
            <div className="credential-card-top">
              <Award size={19} />
              <span>VERIFIED BADGE</span>
            </div>
            <h5>{item.title}</h5>
            <p>{item.issuer}</p>
            <span className="credential-date">{item.date}</span>
          </article>
        ))}
      </div>

      <a
        href="https://www.credly.com/users/kaye-ann-joy-oquindo"
        target="_blank"
        rel="noopener noreferrer"
        className="credentials-link"
      >
        View all badges on Credly
        <ArrowUpRight size={16} />
      </a>
    </div>

    <div className="credentials-group">
      <div className="credentials-group-heading">
        <span>02</span>
        <h4>Certificates & Training</h4>
      </div>

      <div className="certificate-list">
        {[
          {
            title: "Certificate of Proficiency",
            issuer: "Ignite Philippines · Wadhwani Foundation",
            date: "May 13, 2026",
          },
          {
            title: "Technical Prevention & Incident Response",
            issuer: "Training Certificate",
          },
          {
            title: "Introduction to Critical Infrastructure Protection",
            issuer: "Training Certificate",
          },
          {
            title: "Digital Safety Awareness & Cyber Hygiene",
            issuer: "Training Certificate",
          },
          {
            title: "Microsoft's Guide to a Secure Digital World",
            issuer: "Training Certificate",
          },
        ].map((item) => (
          <article className="certificate-text-item" key={item.title}>
            <span className="certificate-item-icon">
              <Award size={18} />
            </span>
            <div>
              <h5>{item.title}</h5>
              <p>{item.issuer}</p>
              {item.date && (
                <span className="credential-date">{item.date}</span>
              )}
            </div>
            <span className="certificate-item-arrow">
              <ArrowUpRight size={17} />
            </span>
          </article>
        ))}
      </div>
    </div>

    <div className="credentials-bottom-note">
      <Sparkles size={17} />
      <span>ALWAYS LEARNING · ALWAYS BUILDING</span>
    </div>
  </div>
)}

      </motion.div>
    </div>
  </div>
</section>


      <section id="projects" className="content-section projects-section">
  <SectionHeading
    number="03"
    label="SELECTED WORK"
    title="Things I create."
  />

  <motion.p
    className="projects-intro"
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6 }}
  >
    Academic projects, technical experiments, and ideas brought to life
    through code, creativity, and continuous learning.
  </motion.p>

  <ProjectsCarousel />
</section>

      <section id="certifications" className="content-section certifications-section">
  <SectionHeading
    number="04"
    label="MILESTONES"
    title="Certifications & achievements."
  />

  <motion.p
    className="certifications-intro"
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6 }}
  >
    A collection of courses, credentials, and milestones that reflect my
    commitment to continuous learning and growth in technology.
  </motion.p>

  <CertificationsGallery />
</section>

      
<section id="skills" className="content-section skills-section">
  <SectionHeading
    number="05"
    label="MY TOOLKIT"
    title="Skills & technologies."
  />

  <motion.p
    className="skills-intro"
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6 }}
  >
    The skills, tools, and technologies I use to develop projects,
    explore creative ideas, and continue growing as a Computer Science student.
  </motion.p>

  <div className="skills-grid">
    {[
      {
        number: "01",
        title: "Programming",
        icon: <Code2 size={23} />,
        description: "Programming languages for application logic and software development.",
        skills: ["Java", "Python", "C#"],
      },
      {
        number: "02",
        title: "Web Development",
        icon: <Globe size={23} />,
        description: "Technologies for creating websites and web applications.",
        skills: ["HTML", "CSS", "JavaScript", "PHP", "Laravel"],
      },
      {
        number: "03",
        title: "Design & Creative Tools",
        icon: <Sparkles size={23} />,
        description: "Tools for visual content, creative projects, and design work.",
        skills: ["Canva", "Figma", "CapCut", "Layout Design"],
      },
      {
        number: "04",
        title: "Game Development",
        icon: <ArrowUpRight size={23} />,
        description: "Game creation and gameplay systems explored in academic projects.",
        skills: ["Unity", "C#", "3D Game Development", "AI Navigation"],
      },
      {
        number: "05",
        title: "Management & Soft Skills",
        icon: <Sparkles size={23} />,
        description: "Organizational and interpersonal skills developed through school and team activities.",
        skills: [
          "Team Coordination",
          "Communication",
          "Time Management",
          "Public Speaking",
          "Organization",
        ],
      },
    ].map((category, index) => (
      <motion.article
        key={category.number}
        className="skill-category-card glass-card"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
        whileHover={{ y: -5 }}
      >
        <div className="skill-card-top">
          <span className="skill-card-number">{category.number}</span>
          <span className="skill-card-symbol">
            {category.icon}
          </span>
        </div>

        <h3>{category.title}</h3>

        <p className="skill-category-description">
          {category.description}
        </p>

        <div className="skill-tags">
          {category.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </motion.article>
    ))}
  </div>

  <motion.div
    className="skills-bottom-note"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    <Sparkles size={17} />
    <span>ALWAYS LEARNING · ALWAYS BUILDING</span>
  </motion.div>
</section>


     

{/* CONTACT SECTION */}
<section id="contact" className="content-section contact-section">
  <SectionHeading
    number="06"
    label="START A CONVERSATION"
    title="Let's connect."
  />

  <div className="contact-featured-card">
    <div className="contact-featured-glow" />

    <div className="contact-featured-top">
      <div className="contact-featured-icon">
        <Mail size={25} />
      </div>

      <span className="contact-open-status">
        <span className="availability-dot" />
        OPEN TO CONNECT
      </span>
    </div>

    <div className="contact-featured-content">
      <span className="contact-eyebrow">
        HAVE AN IDEA? LET'S TALK.
      </span>

      <h3>Something great starts with a conversation.</h3>

      <p>
        Have a project, collaboration, opportunity, or simply want
        to say hello? I'd love to hear from you.
      </p>
    </div>

    {/* EMAIL BUTTON */}
   <a
  className="contact-email-button"
  href="https://mail.google.com/mail/?view=cm&fs=1&to=oquindokayeannjoy29%40gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  <Mail size={18} />
  <span>Send me an email</span>
  <ArrowUpRight size={18} />
</a>

    {/* EMAIL ADDRESS */}
    <a
      href="mailto:oquindokayeannjoy29@gmail.com"
      className="contact-email-address"
    >
      oquindokayeannjoy29@gmail.com
    </a>

    {/* CONTACT NUMBER */}
    <a
      href="tel:09275157790"
      className="contact-phone-link"
    >
      <Phone size={15} />
      0927-515-7790
      <Phone size={15} />
      0994-614-4975
    </a>

    <span className="contact-card-index">
      CONTACT / 06
    </span>
  </div>
</section>


{/* SOCIALS SECTION */}
<section id="socials" className="content-section social-section">
  <div className="social-heading">
    <div>
      <span className="social-eyebrow">ELSEWHERE ON THE INTERNET</span>
      <h2>Find me online.</h2>
      <p>
        Explore my work, connect with me, and follow my journey.
      </p>
    </div>

    <span className="social-heading-index">SOCIAL LINKS / 07</span>
  </div>

  <div className="social-floating-grid">

    {/* GITHUB */}
    <a
      href="https://github.com/weweakaye"
      target="_blank"
      rel="noopener noreferrer"
      className="social-floating-tile"
      aria-label="Visit my GitHub profile"
    >
      <span className="social-floating-icon">
        <Code2 size={25} />
      </span>

      <span className="social-floating-text">
        <strong>GitHub</strong>
        <small>Projects & repositories</small>
      </span>

      <ArrowUpRight className="social-floating-arrow" size={19} />
      <span className="social-tile-number">01</span>
    </a>

    {/* LINKEDIN */}
    <a
      href="https://www.linkedin.com/in/kaye-ann-joy-oquindo/"
      target="_blank"
      rel="noopener noreferrer"
      className="social-floating-tile"
      aria-label="Visit my LinkedIn profile"
    >
      <span className="social-floating-icon">
        <Globe size={25} />
      </span>

      <span className="social-floating-text">
        <strong>LinkedIn</strong>
        <small>Professional connections</small>
      </span>

      <ArrowUpRight className="social-floating-arrow" size={19} />
      <span className="social-tile-number">02</span>
    </a>

    {/* FACEBOOK */}
    <a
      href="https://www.facebook.com/KayeAnn.Oquindo/"
      target="_blank"
      rel="noopener noreferrer"
      className="social-floating-tile"
      aria-label="Visit my Facebook profile"
    >
      <span className="social-floating-icon">
        <AtSign size={25} />
      </span>

      <span className="social-floating-text">
        <strong>Facebook</strong>
        <small>Connect with me</small>
      </span>

      <ArrowUpRight className="social-floating-arrow" size={19} />
      <span className="social-tile-number">03</span>
    </a>

    {/* CREDLY */}
    <a
      href="https://www.credly.com/users/kaye-ann-joy-oquindo"
      target="_blank"
      rel="noopener noreferrer"
      className="social-floating-tile"
      aria-label="Visit my Credly profile"
    >
      <span className="social-floating-icon">
        <Award size={25} />
      </span>

      <span className="social-floating-text">
        <strong>Credly</strong>
        <small>Verified achievements</small>
      </span>

      <ArrowUpRight className="social-floating-arrow" size={19} />
      <span className="social-tile-number">04</span>
    </a>

  </div>

  <div className="social-bottom-note">
    <Sparkles size={15} />
    <span>THANK YOU FOR VISITING MY PORTFOLIO.</span>
  </div>
</section>


      <footer className="site-footer">
        <a href="#home" className="brand">
  <span className="brand-icon brand-logo-frame">
    <img src="/images/devkaye-k-logo.png" alt="DEVKAYE" />
  </span>
  <span>DEV<span className="purple-text">KAYE</span></span>
</a>
        <span>DESIGNED WITH PURPOSE. BUILT WITH PASSION © {new Date().getFullYear()}</span>
        <a href="#home" className="back-to-top">BACK TO TOP ↑</a>
      </footer>
          <PortfolioAssistant />

    </main>
  );
}


function ProjectScreenshot({
  src,
  label,
  number,
}: {
  src: string;
  label: string;
  number: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="project-screenshot">
      <div className="project-screenshot-placeholder">
        <div className="screenshot-placeholder-icon">
          <Code2 size={34} strokeWidth={1.3} />
        </div>

        <span className="screenshot-placeholder-number">
          PROJECT {number}
        </span>

        <strong>{label}</strong>

        <small>Add your project screenshot</small>
      </div>

      {!imageFailed && (
        <img
          src={src}
          alt={`${label} project screenshot`}
          className="project-screenshot-image"
          onError={() => setImageFailed(true)}
        />
      )}

      <span className="screenshot-corner-label">PREVIEW / {number}</span>
    </div>
  );
}

function ProjectsCarousel() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  
const projects = [
  {
    id: "muted",
    number: "01",
    name: "MUTED",
    subtitle: "Gesture-Driven Game Control System",
    category: "THESIS · COMPUTER VISION",
    image: "/images/projects/muted.png",
    description:
      "A research project exploring gesture-based game control through computer vision and deep learning.",
    details:
      "MUTED explores real-time hand gesture recognition to control gameplay using computer vision and deep learning, including CNN and CNN-GRU model approaches.",
    technologies: ["Python", "OpenCV", "Machine Learning", "CNN", "CNN-GRU"],
    githubUrl: "",
    liveUrl: "",
  },
  
{
  id: "smashq",
  number: "02",
  name: "SMASHQ",
  subtitle: "Badminton Queue Management System",
  category: "DESKTOP APPLICATION",
  image: "/images/projects/smashq.png",
  description:
    "A desktop application designed to organize badminton player queues and court management.",
  details:
    "SMASHQ is an offline-capable desktop application built with Electron and Node.js. It provides a digital approach to managing badminton queues and organizing court activities.",
  technologies: [
    "Electron",
    "Node.js",
    "JavaScript",
    "Desktop Development"
  ],
  githubUrl: "https://github.com/weweakaye/SmashQ",
  liveUrl: "https://smashq.vercel.app",
},
{
  id: "pixready",
  number: "03",
  name: "PIXREADY",
  subtitle: "Photo Printing Web Application",
  category: "WEB DEVELOPMENT",
  image: "/images/projects/pixready.png",
  description:
    "A web application that simplifies photo preparation through customizable layouts and print-ready previews.",
  details:
    "PixReady is a web-based photo preparation and printing application built with Next.js and React. It features a workspace for arranging photos, selecting print layouts, and preparing printable outputs.",
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "jsPDF"
  ],
  githubUrl: "https://github.com/weweakaye/pix-ready",
  liveUrl: "https://pix-ready.vercel.app",
},

  {
    id: "hims",
    number: "04",
    name: "HIMS",
    subtitle: "Hospital Information Management System",
    category: "SOFTWARE DEVELOPMENT",
    image: "/images/projects/hims.png",
    description:
      "A system project focused on organizing hospital information and digital records.",
    details:
      "This project applies software development and database management concepts to hospital information, system features, and digital record organization.",
    technologies: ["PHP", "Laravel", "MySQL", "Database Design"],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "unity-game",
    number: "05",
    name: "3D AI-BASED GAME",
    subtitle: "Interactive Game Development in Unity",
    category: "GAME DEVELOPMENT",
    image: "/images/projects/unity-game.png",
    description:
      "A 3D game exploring character controls, AI agents, navigation, and interactive gameplay.",
    details:
      "Developed with Unity and C#, this project explores character movement, camera controls, waypoint navigation, player detection, obstacle avoidance, and AI chase behavior.",
    technologies: ["Unity", "C#", "3D Development", "AI Navigation"],
    githubUrl: "",
    liveUrl: "",
  },
];


  return (
    <div className="projects-equal-grid">
      {projects.map((project, index) => {
        const isExpanded = expandedProject === project.id;

        return (
          <motion.article
            key={project.id}
            className="equal-project-card glass-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <ProjectScreenshot
              src={project.image}
              label={project.name}
              number={project.number}
            />

            <div className="equal-project-content">
              <span className="equal-project-category">
                {project.number} / {project.category}
              </span>

              <h3>{project.name}</h3>
              <p className="equal-project-subtitle">{project.subtitle}</p>
              <p className="equal-project-description">{project.description}</p>

              <div className="project-tech-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <button
                type="button"
                className="project-expand-button"
                aria-expanded={isExpanded}
                onClick={() =>
                  setExpandedProject(isExpanded ? null : project.id)
                }
              >
                {isExpanded ? "Close details" : "Explore project"}
                <ArrowUpRight size={18} />
              </button>

              {isExpanded && (
                <motion.div
                  className="project-expanded-details"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="project-details-divider" />
                  <span className="muted-label">PROJECT OVERVIEW</span>
                  <p>{project.details}</p>

                 
<div className="project-link-list">
  <div className="project-link-row">
    <span><Code2 size={16} /> GitHub</span>
    {project.githubUrl ? (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        View repository <ArrowUpRight size={15} />
      </a>
    ) : (
      <span className="project-link-placeholder">
        Coming soon
      </span>
    )}
  </div>

  <div className="project-link-row">
    <span><Globe size={16} /> Live demo</span>
    {project.liveUrl ? (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit project <ArrowUpRight size={15} />
      </a>
    ) : (
      <span className="project-link-placeholder">
        Not available
      </span>
    )}
  </div>
</div>

                </motion.div>
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}


function CertificationsGallery() {
  const [selectedCredential, setSelectedCredential] = useState<{
    title: string;
    organization: string;
    date: string;
    image: string;
    type: "certificate" | "badge";
    verificationUrl?: string;
  } | null>(null);
  useEffect(() => {
  if (!selectedCredential) return;

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setSelectedCredential(null);
    }
  };

  window.addEventListener("keydown", handleEscape);

  return () => {
    document.body.style.overflow = previousOverflow;
    window.removeEventListener("keydown", handleEscape);
  };
}, [selectedCredential]);

  const certifications = [
    {
      id: 1,
      title: "Technical Prevention & Incident Response",
      organization: "ASEAN Foundation",
      date: "August 6, 2026",
      image: "/images/certifications/certificate-1.png",
    },
    {
      id: 2,
      title: "Introduction to Critical Infrastructure Protection",
      organization: "OPSWAT Academy",
      date: "August 6, 2026",
      image: "/images/certifications/certificate-2.png",
    },
    {
      id: 3,
      title: "Digital Safety Awareness & Cybersecurity Hygiene",
      organization: "ASEAN Foundation",
      date: "August 6, 2026",
      image: "/images/certifications/certificate-3.png",
    },
    {
      id: 4,
      title: "Microsoft's Guide to a Secure Digital World",
      organization: "ASEAN Foundation",
      date: "August 6, 2026",
      image: "/images/certifications/certificate-4.png",
    },
    {
      id: 5,
      title: "Python Introduction with Microcontroller",
      organization: "DEVCON Laguna Chapter",
      date: "May 24, 2025",
      image: "/images/certifications/certificate-5.png",
    },
    {
      id: 6,
      title: "Web Development Seminar",
      organization: "Integrated OS",
      date: "March 12, 2025",
      image: "/images/certifications/certificate-6.png",
    },
    {
      id: 7,
      title: "Ignite Philippines – Certificate of Proficiency",
      organization: "Wadhwani Global Entrepreneur",
      date: "May 13, 2026",
      image: "/images/certifications/certificate-7.png",
    },
  ];

  const badges = [
  {
    id: 1,
    title: "Computer Hardware Basics",
    organization: "Cisco Networking Academy",
    date: "October 29, 2026",
    image: "/images/badges/badge-1.png",
    verificationUrl:
      "https://www.credly.com/badges/b9ba98cf-a4b4-4a5f-922d-40adf4d6b479",
  },
  {
    id: 2,
    title: "Data Analytics Essentials",
    organization: "Cisco Networking Academy",
    date: "October 28, 2026",
    image: "/images/badges/badge-2.png",
    verificationUrl:
      "https://www.credly.com/badges/084fcf99-c608-4414-921b-3d4f7d97f080",
  },
  {
    id: 3,
    title: "Ethical Hacker",
    organization: "Cisco Networking Academy",
    date: "September 27, 2026",
    image: "/images/badges/badge-3.png",
    verificationUrl:
      "https://www.credly.com/badges/6831271e-f2ff-4456-bb04-ec973650e7c6",
  },
  {
    id: 4,
    title: "Introduction to Cybersecurity",
    organization: "Cisco Networking Academy",
    date: "October 29, 2026",
    image: "/images/badges/badge-4.png",
    verificationUrl:
      "https://www.credly.com/badges/6207632c-644f-476e-97df-d6cdcf3fec8c",
  },

{
  id: 5,
  title: "Network Support and Security",
  organization: "Cisco Networking Academy",
  date: "November 30, 2026",
  image: "/images/badges/badge-5.png",
  verificationUrl: "https://www.credly.com/badges/3ad82469-2f26-4132-ba6e-3adbb6ef2094/public_url",
},

];

  return (
    <div className="credentials-gallery">

      {/* CERTIFICATIONS */}
      <div className="credential-group">

        <div className="credential-group-heading">
          <div className="credential-heading-left">
            <span className="muted-label">
              01 / COMPLETED LEARNING
            </span>
            <h3>Certifications</h3>
            <p>
              Courses, technical training, and learning
              experiences that contributed to my growth.
            </p>
          </div>

          <span className="credential-count">
            07 CERTIFICATIONS
          </span>
        </div>

        <div className="certifications-grid">
          {certifications.map((certificate) => (
            <article
              key={certificate.id}
              className="credential-card certificate-card"
            >
              <button
                type="button"
                className="credential-image-button certificate-image-button"
                onClick={() =>
                  setSelectedCredential({
                    ...certificate,
                    type: "certificate",
                  })
                }
                aria-label={`View ${certificate.title}`}
              >
                <img
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  className="credential-image"
                  loading="lazy"
                />
                <span className="credential-image-overlay">
                  <Sparkles size={18} />
                  Preview certificate
                </span>
              </button>

              <div className="credential-card-content">
                <span className="credential-index">
                  CERTIFICATE / {String(certificate.id).padStart(2, "0")}
                </span>

                <h4>{certificate.title}</h4>

                <p className="credential-organization">
                  {certificate.organization}
                </p>

                <span className="credential-date">
                  {certificate.date}
                </span>

                <button
                  type="button"
                  className="credential-action"
                  onClick={() =>
                    setSelectedCredential({
                      ...certificate,
                      type: "certificate",
                    })
                  }
                >
                  View Certificate
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          ))}

          {/* FUTURE CERTIFICATE PLACEHOLDER */}
          <div className="credential-add-card">
            <span className="credential-add-icon">
              <X size={20} />
            </span>
            <strong>More to come</strong>
            <p>
              Space reserved for another certificate.
            </p>
            <span className="credential-add-label">
              FUTURE CERTIFICATE
            </span>
          </div>
        </div>
      </div>

      {/* BADGES */}
      <div className="credential-group badge-group">

        <div className="credential-group-heading">
          <div className="credential-heading-left">
            <span className="muted-label">
              02 / DIGITAL RECOGNITION
            </span>
            <h3>Badges & Recognition</h3>
            <p>
              Verified digital badges earned through
              technical learning and completed courses.
            </p>
          </div>

          <span className="credential-count">
            04 BADGES
          </span>
        </div>

        <div className="badges-grid">
          {badges.map((badge) => (
            <article
              key={badge.id}
              className="credential-card badge-card"
            >
              <button
                type="button"
                className="credential-image-button badge-image-button"
                onClick={() =>
                  setSelectedCredential({
                    ...badge,
                    type: "badge",
                  })
                }
                aria-label={`View ${badge.title} badge`}
              >
                <img
                  src={badge.image}
                  alt={`${badge.title} verified badge`}
                  className="credential-image"
                  loading="lazy"
                />
                <span className="credential-image-overlay">
                  <Award size={18} />
                  View badge
                </span>
              </button>

              <div className="credential-card-content">
                <span className="credential-index">
                  BADGE / {String(badge.id).padStart(2, "0")}
                </span>

                <h4>{badge.title}</h4>

                <p className="credential-organization">
                  {badge.organization}
                </p>

                <span className="credential-date">
                  {badge.date}
                </span>

                <button
                  type="button"
                  className="credential-action"
                  onClick={() =>
                    setSelectedCredential({
                      ...badge,
                      type: "badge",
                    })
                  }
                >
                  View Verification
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="credential-future-note">
          <Sparkles size={17} />
          <span>
            Additional badges and achievements will be added as they are earned.
          </span>
        </div>
      </div>

      

{/* LARGE PREVIEW MODAL — RENDERED OUTSIDE THE PORTFOLIO */}
{selectedCredential &&
  typeof document !== "undefined" &&
  createPortal(
    <div
      className="credential-modal"
      onClick={() => setSelectedCredential(null)}
    >
      <div
        className={`credential-modal-panel ${
          selectedCredential.type === "badge"
            ? "credential-modal-panel-badge"
            : "credential-modal-panel-certificate"
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="credential-modal-close"
          onClick={() => setSelectedCredential(null)}
          aria-label="Close preview"
        >
          <X size={21} />
        </button>

        {selectedCredential.type === "badge" ? (
          <>
            {/* TOP HEADER */}
            <div className="credential-modal-heading">
              <span className="muted-label">
                CREDENTIAL DETAILS
              </span>
            </div>

            {/* LEFT SIDE — BADGE IMAGE */}
            <div className="credential-modal-image credential-modal-badge">
              <img
                src={selectedCredential.image}
                alt={`${selectedCredential.title} badge`}
              />
              <span className="credential-modal-badge-caption">
                OFFICIAL BADGE
              </span>
            </div>

            {/* RIGHT SIDE — BADGE INFORMATION */}
            <div className="credential-modal-content">
              <h3>{selectedCredential.title}</h3>

              <p className="credential-organization">
                {selectedCredential.organization}
              </p>

              <span className="credential-date">
                {selectedCredential.date}
              </span>

              <div className="credential-divider" />

              <div className="credential-verification-note">
                <Award size={17} />
                <span>
                  Credly verified
                </span>
              </div>

              {selectedCredential.verificationUrl && (
                <a
                  href={selectedCredential.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="credential-action credential-verification-link"
                >
                  Verify
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </>
        ) : (
          <>
            {/* CERTIFICATE HEADER */}
            <div className="credential-modal-heading">
              <span className="muted-label">
                CERTIFICATE PREVIEW
              </span>

              <h3>{selectedCredential.title}</h3>
              <p>{selectedCredential.organization}</p>
              <span>{selectedCredential.date}</span>
            </div>

            {/* CERTIFICATE IMAGE */}
            <div className="credential-modal-image credential-modal-certificate">
              <img
                src={selectedCredential.image}
                alt={`${selectedCredential.title} certificate`}
              />
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  )}


    </div>
  );
}

function SectionHeading({
  number,
  label,
  title,
}: {
  number: string;
  label: string;
  title: string;
}) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 100, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 1.1,
        ease: "easeOut",
      }}
    >
      <div className="section-label">
        <span>{number}</span>
        <span>{label}</span>
      </div>
      <h2>{title}</h2>
    </motion.div>
  );
}


