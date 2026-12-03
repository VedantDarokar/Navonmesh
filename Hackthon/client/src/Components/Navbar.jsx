import { useState } from "react";
import "../Styles/navbar.css";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import navonmeshLogo from "../assets/navonmesh_official_logo.png";
import { clearRoomReturnTarget } from "../utils/roomNavigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const jumpToChapter = (progress) => {
    setIsMenuOpen(false);
    clearRoomReturnTarget();
    if (location.pathname === "/") {
      if (window.__jumpTo3DProgress) {
        window.__jumpTo3DProgress(progress);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      navigate("/", { state: { restoreProgress: progress } });
    }
  };

  return (
    <nav className="tk27-navbar">
      {/* Far Left: Navonmesh'27 Official Logo & SSGMCE Shegaon Submark */}
      <div
        className="tk27-brand"
        onClick={() => jumpToChapter(0.0)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && jumpToChapter(0.0)}
      >
        <img
          src={navonmeshLogo}
          alt="Navonmesh'27"
          className="tk27-brand-logo-img"
        />
        <div className="tk27-brand-text">
          <span className="tk27-brand-sub">S S G M C E &nbsp;·&nbsp; S H E G A O N</span>
        </div>
      </div>

      {/* Center: Simple text-only navigation links */}
      <ul className={`tk27-nav-links ${isMenuOpen ? "open" : ""}`}>
        <li>
          <button type="button" onClick={() => jumpToChapter(0.36)}>
            EVENTS
          </button>
        </li>
        <li>
          <button type="button" onClick={() => jumpToChapter(0.50)}>
            COMPETITIONS
          </button>
        </li>
        <li>
          <button type="button" onClick={() => jumpToChapter(0.75)}>
            WORKSHOPS
          </button>
        </li>
        <li>
          <button type="button" onClick={() => jumpToChapter(0.84)}>
            HACKATHONS
          </button>
        </li>
        <li>
          <button
            type="button"
            className={location.pathname === "/gallery" ? "active" : ""}
            onClick={() => {
              setIsMenuOpen(false);
              navigate("/gallery");
            }}
          >
            GALLERY
          </button>
        </li>
        <li>
          <button type="button" onClick={() => jumpToChapter(0.938)}>
            MAP
          </button>
        </li>
        <li>
          <button
            type="button"
            className={location.pathname === "/team" ? "active" : ""}
            onClick={() => {
              setIsMenuOpen(false);
              navigate("/team");
            }}
          >
            TEAM
          </button>
        </li>
        <li>
          <button type="button" onClick={() => jumpToChapter(0.91)}>
            SPONSORS
          </button>
        </li>
        <li>
          <button type="button" onClick={() => jumpToChapter(1.0)}>
            CONTACT
          </button>
        </li>
      </ul>

      {/* Right-aligned group: SIGN IN button + Mobile toggle */}
      <div className="tk27-nav-right">
        <NavLink
          to="/team-login"
          className="tk27-signin-btn"
          onClick={() => setIsMenuOpen(false)}
        >
          SIGN IN
        </NavLink>

        <button
          type="button"
          className="tk27-mobile-toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle Navigation"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
