import React, { useState, useEffect, useRef } from "react";
import Navbar from "../Components/Navbar";
import SocialBar from "../Components/SocialBar";
import Footer from "../Components/Footer";
import ChatBot from "../Components/ChatBot";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import bgVideo from "../assets/bg.mp4";
import RegisterModal from "../Components/RegisterModal";
import { getRoomReturnTarget } from "../utils/roomNavigation";

const MainLayout = () => {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const bgVideoRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/" || location.pathname === "";
  const isImmersive3D = isHomePage || location.pathname === "/gallery";
  const returnTarget = !isHomePage
    ? getRoomReturnTarget(location.pathname, location.state)
    : null;

  // Pause background ambient video when tab is hidden so GPU decode never wastes cycles
  useEffect(() => {
    if (isImmersive3D) return undefined;
    const onVisChange = () => {
      const vid = bgVideoRef.current;
      if (!vid) return;
      if (document.hidden) {
        vid.pause();
      } else {
        vid.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisChange);
    return () => document.removeEventListener("visibilitychange", onVisChange);
  }, [isImmersive3D]);

  const openRegister = () => setIsRegisterOpen(true);
  const closeRegister = () => setIsRegisterOpen(false);

  return (
    <div className={isImmersive3D ? "tk27-home-layout" : "app-layout"}>
      {!isImmersive3D && (
        <video
          ref={bgVideoRef}
          className="global-bg-video"
          src={bgVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      )}

      <Navbar onRegisterClick={openRegister} />

      {returnTarget && (
        <button
          type="button"
          className="tk27-back-to-room-btn"
          onClick={() =>
            navigate("/", { state: { restoreProgress: returnTarget.progress } })
          }
          aria-label={`Back to ${returnTarget.label}`}
        >
          <span className="tk27-back-to-room-arrow" aria-hidden="true">
            ←
          </span>
          <span className="tk27-back-to-room-label">
            BACK TO {returnTarget.label}
          </span>
        </button>
      )}

      {!isImmersive3D && <SocialBar />}

      <main className="app-content">
        <Outlet context={{ openRegister }} />
      </main>

      {!isImmersive3D && <Footer />}
      {!isImmersive3D && <ChatBot />}

      {isRegisterOpen && <RegisterModal onClose={closeRegister} />}
    </div>
  );
};

export default MainLayout;
