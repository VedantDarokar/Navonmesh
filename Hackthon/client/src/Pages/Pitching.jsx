import React, { useEffect } from "react";
import "../Styles/projectExpo.css";
import { FaRocket } from "react-icons/fa";
import { Link } from "react-router-dom";
import pitchingPoster from "../assets/techkriti/event_pitching.jpg";

const Pitching = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const rounds = [
        {
            title: "Idea Validation",
            subtitle: "Problem Discovery & Market Fit",
            desc: "Articulate the core problem statement, target audience, and why your solution creates measurable impact.",
            tag: "Round 01",
        },
        {
            title: "Business Model & MVP",
            subtitle: "Scalability & Prototype Demo",
            desc: "Present unit economics, revenue channels, technical architecture, and a working prototype or lean canvas.",
            tag: "Round 02",
        },
        {
            title: "Live Investor Pitch",
            subtitle: "5-Min Deck + Jury Q&A",
            desc: "Deliver a crisp, high-conviction pitch to SSGMCE faculty, alumni founders, and industry mentors.",
            tag: "Final Stage",
        },
    ];

    return (
        <div className="projectexpo-page ankur-voyager-theme">
            {/* Background elements */}
            <div className="voyager-grid-overlay"></div>
            <div className="voyager-vignette"></div>

            {/* Cinematic Hero */}
            <div className="ankur-hero">
                <div className="hero-poster">
                    <div className="poster-frame">
                        <img
                            src={pitchingPoster}
                            alt="Pitching Competition — Internal Event Only SSGMCE"
                            className="poster-img"
                        />
                        <div className="poster-tech-stats">
                            <div className="stat-line">ACCESS: ONLY SSGMCE</div>
                            <div className="stat-line">MISSION_NODE: PITCH_DECK</div>
                        </div>
                    </div>
                </div>

                <div className="ankur-intel">
                    <div className="intel-header">
                        <div className="mission-status-container">
                            <span className="mission-status pulse">● INTERNAL EVENT • ONLY SSGMCE</span>
                            <span className="mission-status-tech">INCUBATION GRID: ACTIVE</span>
                        </div>
                        <h1 className="ankur-main-title">PITCHING COMPETITION</h1>
                        <div className="ankur-intel-subtitle">INTERNAL EVENT • ONLY SSGMCE</div>
                    </div>

                    <div className="intel-description-box">
                        <span className="box-label">MISSION_OBJECTIVE</span>
                        <p className="ankur-header-desc">
                            An exclusive SSGMCE entrepreneurial arena where student innovators transform bold ideas into structured startup pitches. Validate your problem-solution fit, sharpen your business model, and pitch live before founders and mentors.
                        </p>
                        <div className="intel-accents">
                            <div className="accent-bar"></div>
                            <div className="accent-dots"></div>
                        </div>
                    </div>

                    <div className="header-actions">
                        <Link to="/register?event=pursuit" className="register-rocket-btn animate-float">
                            <span className="reg-text">REGISTER FOR PITCHING</span>
                            <div className="reg-icon-circle">
                                <FaRocket />
                            </div>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Pitch Specs HUD */}
            <div className="ankur-hud-specs">
                <div className="ankur-spec-item">
                    <div className="hud-label">TEAM_SIZE</div>
                    <div className="hud-value">1 - 4 FOUNDERS</div>
                    <div className="hud-bar"><div className="fill" style={{ width: "80%" }}></div></div>
                </div>
                <div className="ankur-spec-item">
                    <div className="hud-label">ELIGIBILITY</div>
                    <div className="hud-value">ONLY SSGMCE STUDENTS</div>
                    <div className="hud-bar"><div className="fill" style={{ width: "100%" }}></div></div>
                </div>
                <div className="ankur-spec-item">
                    <div className="hud-label">FORMAT</div>
                    <div className="hud-value">PITCH DECK + Q&amp;A</div>
                    <div className="hud-bar"><div className="fill" style={{ width: "90%" }}></div></div>
                </div>
                <div className="ankur-spec-item">
                    <div className="hud-label">REWARDS</div>
                    <div className="hud-value">CASH PRIZES &amp; INCUBATION MENTORSHIP</div>
                    <div className="hud-bar"><div className="fill" style={{ width: "95%" }}></div></div>
                </div>
            </div>

            {/* Pitch Rounds */}
            <div className="ankur-tracks-section">
                <div className="section-title-wrap">
                    <h2 className="section-title">COMPETITION ROUNDS</h2>
                    <p className="section-subtitle">Three high-impact evaluation stages from idea to investor deck</p>
                </div>

                <div className="tracks-grid">
                    {rounds.map((r, idx) => (
                        <div className="track-card glass-panel" key={idx}>
                            <div className="track-tag">{r.tag}</div>
                            <h3 className="track-name">{r.title}</h3>
                            <div className="track-sub">{r.subtitle}</div>
                            <p className="track-desc">{r.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Pitching;
