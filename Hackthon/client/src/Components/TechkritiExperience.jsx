import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/techkriti_experience.css";
import TechTreeCanvas from "./TechTreeCanvas";

// Event & Art Assets
import hackathonPoster from "../assets/HACKATHON.jpeg";
import projectExpoPoster from "../assets/PROJECT COMPETITION.png";
import udbhavPoster from "../assets/udbhav_poster_updated.jpeg";
import pursuitPoster from "../assets/PURSUIT POSTER.jpeg";
import culturalPoster from "../assets/cultural01.png";
import epicBg from "../assets/yuganantar_epic_bg.jpg";
import parchmentBg from "../assets/parchment_bg.jpg";
import firstFrameImg from "../assets/first_frame (1).png";

const CHAPTERS = [
  { id: "hero", label: "00 HERO" },
  { id: "origin", label: "01 ORIGIN" },
  { id: "gallery", label: "02 SUMMITS" },
  { id: "portal", label: "03 PORTAL" },
  { id: "network", label: "04 NETWORK" },
  { id: "impact", label: "05 IMPACT" },
  { id: "faq", label: "06 FAQ" },
];

const EVENTS_GALLERY = [
  {
    id: "hackathon",
    title: "SRIJAN HACKATHON",
    category: "TECH SUMMIT • 24H",
    desc: "24-hour national code sprint solving real-world challenges in AI, Web3, and IoT.",
    image: hackathonPoster,
    route: "/hackathon",
  },
  {
    id: "projectexpo",
    title: "ANKUR EXPO",
    category: "HARDWARE & AI EXPO",
    desc: "State-level hardware prototype and research innovation exhibition with industry judges.",
    image: projectExpoPoster,
    route: "/projectexpo",
  },
  {
    id: "conference",
    title: "UDBHAV CONFERENCE",
    category: "RESEARCH CONCLAVE",
    desc: "National student research paper presentation and technical symposium.",
    image: udbhavPoster,
    route: "/conference",
  },
  {
    id: "pursuit",
    title: "PURSUIT ARENA",
    category: "COMPETITIONS & CODE",
    desc: "Algorithmic speed coding, bug hunting, and competitive debugging challenges.",
    image: pursuitPoster,
    route: "/pursuit",
  },
  {
    id: "cultural",
    title: "YUGANANTAR NIGHT",
    category: "CELEBRITY GALA",
    desc: "Massive musical concert, EDM night, and celebration of artistic talents.",
    image: culturalPoster,
    route: "/cultural",
  },
];

const FAQ_DATA = [
  {
    q: "What is Navonmesh 2026?",
    a: "Navonmesh is the annual flagship technical and entrepreneurial festival of Shri Sant Gajanan Maharaj College of Engineering (SSGMCE), Shegaon. It gathers thousands of innovators, developers, researchers, and creators across India for 3 days of competitions, hackathons, and exhibitions.",
  },
  {
    q: "Who is eligible to interface with Navonmesh'26?",
    a: "Students from all recognized universities, engineering colleges, polytechnics, and management institutes across India are eligible to register and participate in summits, hackathons, and events.",
  },
  {
    q: "What are the official dates and schedule?",
    a: "Navonmesh 2026 will run over three high-intensity days featuring non-stop 24h hackathons, hardware exhibitions, keynote addresses, and evening cultural galas. Detailed venue schedules are released on the portal.",
  },
  {
    q: "Can I participate in multiple events?",
    a: "Yes! Participants can register for individual events (like Hackathon, Project Expo, or Pursuit) or acquire an All-Access Festival Pass that covers workshops, keynotes, and competition entries.",
  },
  {
    q: "What is the Festival Pass and what does it include?",
    a: "The Festival Pass includes official entry to the campus, competition participation credentials, souvenir delegate kit, food tokens, and access to all keynote sessions and the grand Yuganantar concert night.",
  },
  {
    q: "What is the payment and verification process?",
    a: "Registration can be completed online via UPI / QR scanner directly on this portal. After submitting the 12-digit UTR reference, your digital delegate pass with QR code will be generated instantly.",
  },
];

const TechkritiExperience = ({ onRegisterClick }) => {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);
  const navigate = useNavigate();
  const isTransitioningRef = useRef(false);

  // Wheel scroll chapter navigation
  useEffect(() => {
    let wheelTimeout;
    const handleWheel = (e) => {
      // Don't hijack if user is scrolling inside an element with inner scroll
      if (Math.abs(e.deltaY) < 30) return;
      if (isTransitioningRef.current) return;

      if (e.deltaY > 0) {
        // Scroll forward
        setCurrentChapter((prev) => {
          if (prev < CHAPTERS.length - 1) {
            isTransitioningRef.current = true;
            wheelTimeout = setTimeout(() => {
              isTransitioningRef.current = false;
            }, 800);
            return prev + 1;
          }
          return prev;
        });
      } else {
        // Scroll backward
        setCurrentChapter((prev) => {
          if (prev > 0) {
            isTransitioningRef.current = true;
            wheelTimeout = setTimeout(() => {
              isTransitioningRef.current = false;
            }, 800);
            return prev - 1;
          }
          return prev;
        });
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      clearTimeout(wheelTimeout);
    };
  }, []);

  // Keyboard arrow keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        setCurrentChapter((prev) => Math.min(prev + 1, CHAPTERS.length - 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        setCurrentChapter((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Touch handlers
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrentChapter((prev) => Math.min(prev + 1, CHAPTERS.length - 1));
      } else {
        setCurrentChapter((prev) => Math.max(prev - 1, 0));
      }
    }
  };

  const jumpToChapter = (idx) => {
    setCurrentChapter(idx);
  };

  return (
    <div
      className="tk-experience-container"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Ambience Layers */}
      <div className="tk-ambient-glow" />
      <div className="tk-particles-layer" />

      {/* Main Chapter Stage Viewport */}
      <div className="tk-stage-viewport">
        <div
          className="tk-chapters-slider"
          style={{ transform: `translateX(-${currentChapter * 100}%)` }}
        >
          {/* ============================================================
              00. HERO STAGE (The Glowing Circuit Tree of Life)
              ============================================================ */}
          <section className={`tk-chapter-screen ${currentChapter === 0 ? "active" : ""}`}>
            <div className="tk-hero-content">
              {/* Left Column: Brand & Typography */}
              <div className="tk-hero-left">
                <div className="tk-hero-badge">
                  <span>SSGMCE</span>
                  <span>•</span>
                  <span>PRESENTS</span>
                </div>

                <h1 className="tk-hero-title">NAVONMESH</h1>
                <p className="tk-hero-marathi">ज्ञानातून नवोन्मेष, नवोन्मेषातून विकास</p>

                <p className="tk-hero-desc">
                  The premier technical and entrepreneurial festival of SSGMCE. A grand
                  celebration of innovation, technology, and engineering excellence uniting the
                  sharpest student minds across India.
                </p>

                <div className="tk-hero-actions">
                  <button
                    onClick={onRegisterClick}
                    className="tk-btn-gold-pill"
                    id="hero-register-btn"
                  >
                    <span>Register Now</span>
                    <span className="tk-arrow-circle">→</span>
                  </button>

                  <a
                    href="https://drive.google.com/file/d/1Xy_Jz-NlAByWw2A-z3rW4e8BvQ_rU7yJ/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tk-btn-outline-pill"
                  >
                    Brochure ⤓
                  </a>
                </div>

                <div className="tk-hero-tag-footer">
                  <span>THE AGE OF INNOVATION</span>
                  <span style={{ margin: "0 10px", color: "var(--tk-gold)" }}>•</span>
                  <span>NAVONMESH 2026</span>
                </div>
              </div>

              {/* Right Column: Animated Motherboard Circuit Tree */}
              <div className="tk-hero-right">
                <TechTreeCanvas />

                {/* Chapter 1 Slanted Peek Edge */}
                <div className="tk-hero-peek" onClick={() => jumpToChapter(1)}>
                  <span className="tk-peek-chapter">Chapter 1</span>
                  <span className="tk-peek-title">BORN AT SSGMCE</span>
                  <span className="tk-peek-cta">Scroll to Visit →</span>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              01. CHAPTER 1: THE ORIGIN (Every Revolution Has An Origin)
              ============================================================ */}
          <section className={`tk-chapter-screen ${currentChapter === 1 ? "active" : ""}`}>
            <div className="tk-origin-content">
              {/* Left Column: Storytelling */}
              <div className="tk-origin-text-panel">
                <span className="tk-chapter-tag">Chapter 1</span>
                <h2 className="tk-chapter-headline">BORN AT SSGMCE</h2>

                <div className="tk-origin-columns">
                  <p className="tk-origin-col-text">
                    Since inception, Navonmesh has sparked curiosity, technical mastery, and
                    bold experimentation among engineering students. It began, like every breakthrough,
                    with a question.
                  </p>
                  <p className="tk-origin-col-text">
                    Walk forward through the chapters to Navonmesh 2026: three days of national summits,
                    24h hackathons, autonomous robotics, and unforgettable nights.
                  </p>
                </div>

                <div style={{ marginTop: "15px" }}>
                  <button
                    onClick={() => jumpToChapter(2)}
                    className="tk-btn-outline-pill"
                  >
                    Explore Summits →
                  </button>
                </div>
              </div>

              {/* Right Column: Grand Golden Picture Frame */}
              <div className="tk-gold-art-frame">
                <div className="tk-art-frame-inner">
                  <img
                    src={firstFrameImg}
                    alt="Origin Discovery Art"
                    className="tk-art-frame-backdrop"
                  />
                  <div className="tk-art-frame-vignette" />
                  <div className="tk-art-frame-content">
                    <span className="tk-art-eyebrow">THE ORIGIN</span>
                    <h3 className="tk-art-title">EVERY REVOLUTION HAS AN ORIGIN</h3>
                    <p className="tk-art-desc">
                      “A seed, a curious mind beneath it, and the courage to question.
                      Navonmesh begins where that question does.”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              02. CHAPTER 2: ASIA'S LARGEST STAGE / SPOTLIGHT ART GALLERY
              ============================================================ */}
          <section className={`tk-chapter-screen ${currentChapter === 2 ? "active" : ""}`}>
            <div className="tk-gallery-content">
              <div className="tk-gallery-header">
                <div>
                  <span className="tk-chapter-tag">Chapter 2</span>
                  <h2 className="tk-chapter-headline" style={{ fontSize: "2.4rem" }}>
                    ASIA'S LARGEST STAGE
                  </h2>
                </div>
                <p style={{ color: "var(--tk-text-muted)", maxWidth: "420px", fontSize: "0.9rem" }}>
                  Ten major technical summits and national competitive arenas where the sharpest minds convene.
                </p>
              </div>

              {/* Marquee Glowing Industrial Truss */}
              <div className="tk-marquee-truss">
                {[...Array(18)].map((_, i) => (
                  <div key={i} className="tk-marquee-bulb" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>

              {/* Spotlight Cards Strip */}
              <div className="tk-spotlight-cards-strip">
                {EVENTS_GALLERY.map((evt) => (
                  <Link to={evt.route} key={evt.id} className="tk-spotlight-card">
                    <div className="tk-card-art-box">
                      <span className="tk-card-frame-bracket tk-bracket-tl" />
                      <span className="tk-card-frame-bracket tk-bracket-br" />
                      <img src={evt.image} alt={evt.title} className="tk-card-art-img" />
                    </div>
                    <div className="tk-card-info">
                      <span className="tk-card-category">{evt.category}</span>
                      <h4 className="tk-card-title">{evt.title}</h4>
                      <p className="tk-card-desc">{evt.desc}</p>
                      <span className="tk-card-action-link">
                        View Event <span>→</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Bottom Marquee Truss */}
              <div className="tk-marquee-truss">
                {[...Array(18)].map((_, i) => (
                  <div key={i} className="tk-marquee-bulb" style={{ animationDelay: `${i * 0.12}s` }} />
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================
              03. CHAPTER 3: THE GEOMETRIC IRIS APERTURE TUNNEL
              ============================================================ */}
          <section className={`tk-chapter-screen ${currentChapter === 3 ? "active" : ""}`}>
            <div className="tk-aperture-screen">
              <div className="tk-aperture-portal">
                <div className="tk-aperture-blade-ring" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <div
                    key={deg}
                    className="tk-aperture-blade"
                    style={{ transform: `rotate(${deg}deg)` }}
                  />
                ))}
                <div className="tk-portal-core">
                  <span className="tk-chapter-tag" style={{ fontSize: "0.7rem" }}>Portal</span>
                  <h3 style={{ fontSize: "1.1rem", margin: "6px 0", color: "#fff" }}>
                    THE AGE OF IDEAS
                  </h3>
                  <p style={{ fontSize: "0.75rem", color: "var(--tk-text-muted)" }}>
                    Transitioning to the Network
                  </p>
                </div>
              </div>

              <div style={{ marginTop: "40px", textAlign: "center" }}>
                <button onClick={() => jumpToChapter(4)} className="tk-btn-gold-pill">
                  <span>Enter Network Age</span>
                  <span className="tk-arrow-circle">→</span>
                </button>
              </div>
            </div>
          </section>

          {/* ============================================================
              04. CHAPTER 4: THE NETWORK AGE (Hologram Terminal)
              ============================================================ */}
          <section className={`tk-chapter-screen ${currentChapter === 4 ? "active" : ""}`}>
            <div className="tk-network-content">
              {/* Left: Atmospheric Context */}
              <div>
                <span className="tk-chapter-tag">Chapter 4</span>
                <h2 className="tk-chapter-headline">THE NETWORK AGE</h2>
                <p style={{ color: "var(--tk-text-muted)", fontSize: "1.05rem", lineHeight: "1.7", margin: "20px 0" }}>
                  Build, break, iterate, repeat. Navonmesh 2026 bridges code, hardware, and
                  entrepreneurship into a singular immersive ecosystem.
                </p>
                <div style={{ display: "flex", gap: "16px" }}>
                  <Link to="/gallery" className="tk-btn-outline-pill">
                    View Gallery ↗
                  </Link>
                  <Link to="/team" className="tk-btn-outline-pill">
                    Meet the Team
                  </Link>
                </div>
              </div>

              {/* Right: Floating Holographic Registration Terminal */}
              <div className="tk-holo-terminal">
                <span className="tk-chapter-tag" style={{ color: "#00e5ff" }}>
                  Delegate Interface
                </span>
                <h3 className="tk-holo-title">REGISTER NOW</h3>
                <p className="tk-holo-desc">
                  Navonmesh'26 at SSGMCE: Three days of summits, competitions, hackathons, and
                  nights to remember. Tap the button below to secure your festival pass.
                </p>
                <p className="tk-holo-subtext">⚡ The next breakthrough is yours.</p>

                <button
                  onClick={onRegisterClick}
                  className="tk-btn-gold-pill"
                  style={{ alignSelf: "flex-start", marginTop: "10px" }}
                >
                  <span>Launch Registration</span>
                  <span className="tk-arrow-circle">→</span>
                </button>
              </div>
            </div>
          </section>

          {/* ============================================================
              05. CHAPTER 5: METRICS & IMPACT
              ============================================================ */}
          <section className={`tk-chapter-screen ${currentChapter === 5 ? "active" : ""}`}>
            <div style={{ width: "100%", maxWidth: "1200px", textAlign: "center" }}>
              <span className="tk-chapter-tag">Chapter 5</span>
              <h2 className="tk-chapter-headline" style={{ marginBottom: "10px" }}>
                THE NEXT AGE OF TECH
              </h2>
              <p style={{ color: "var(--tk-text-muted)", fontSize: "1rem" }}>
                Asia's most vibrant student festival measured in real impact.
              </p>

              <div className="tk-stats-grid">
                <div className="tk-stat-box">
                  <span className="tk-stat-number">5,000+</span>
                  <span className="tk-stat-label">Participants</span>
                </div>
                <div className="tk-stat-box">
                  <span className="tk-stat-number">50+</span>
                  <span className="tk-stat-label">Institutes</span>
                </div>
                <div className="tk-stat-box">
                  <span className="tk-stat-number">₹2,00,000+</span>
                  <span className="tk-stat-label">Prize Pool</span>
                </div>
                <div className="tk-stat-box">
                  <span className="tk-stat-number">30+</span>
                  <span className="tk-stat-label">Events & Summits</span>
                </div>
              </div>

              <div style={{ marginTop: "40px" }}>
                <button onClick={() => jumpToChapter(6)} className="tk-btn-outline-pill">
                  Frequently Asked Questions →
                </button>
              </div>
            </div>
          </section>

          {/* ============================================================
              06. CHAPTER 6: FAQ ACCORDION (Matching Video 01:11 - 01:14)
              ============================================================ */}
          <section className={`tk-chapter-screen ${currentChapter === 6 ? "active" : ""}`}>
            <div className="tk-faq-content">
              <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <span className="tk-chapter-tag">Inquiry</span>
                <h2 className="tk-chapter-headline" style={{ fontSize: "2.2rem" }}>
                  FREQUENTLY ASKED QUESTIONS
                </h2>
              </div>

              {FAQ_DATA.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`tk-faq-item ${isOpen ? "open" : ""}`}
                  >
                    <div
                      className="tk-faq-header"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <div className="tk-faq-q-left">
                        <span className="tk-faq-num">0{idx + 1}</span>
                        <h4 className="tk-faq-question">{item.q}</h4>
                      </div>
                      <span className="tk-faq-toggle-btn">+</span>
                    </div>
                    {isOpen && <div className="tk-faq-answer">{item.a}</div>}
                  </div>
                );
              })}

              <div style={{ display: "flex", justifyContent: "center", marginTop: "24px" }}>
                <button onClick={onRegisterClick} className="tk-btn-gold-pill">
                  <span>Register Now</span>
                  <span className="tk-arrow-circle">→</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ============================================================
          BOTTOM CHAPTER NAVIGATION RAIL (HUD)
          ============================================================ */}
      <nav className="tk-navigation-rail" aria-label="Chapter Navigation">
        <button
          className="tk-arrow-nav-btn"
          onClick={() => jumpToChapter(Math.max(0, currentChapter - 1))}
          disabled={currentChapter === 0}
          title="Previous Chapter"
        >
          ←
        </button>

        {CHAPTERS.map((chap, idx) => (
          <button
            key={chap.id}
            className={`tk-nav-dot ${currentChapter === idx ? "active" : ""}`}
            onClick={() => jumpToChapter(idx)}
          >
            <span>{chap.label}</span>
          </button>
        ))}

        <button
          className="tk-arrow-nav-btn"
          onClick={() => jumpToChapter(Math.min(CHAPTERS.length - 1, currentChapter + 1))}
          disabled={currentChapter === CHAPTERS.length - 1}
          title="Next Chapter"
        >
          →
        </button>
      </nav>
    </div>
  );
};

export default TechkritiExperience;
