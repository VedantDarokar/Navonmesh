import { HashRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect, lazy, Suspense } from "react";

import MainLayout from "./Layout/MainLayout";
import Home from "./Pages/Home";
import ScrollToTop from "./Components/ScrollToTop";
import Preloader from "./Components/Preloader";
import authStorage from "./utils/authStorage";
import { hasCompletedInitialPreload } from "./utils/assetPreloader";

// Route-level code splitting so heavy subpages & admin/export libraries never slow initial load
const Hackathon = lazy(() => import("./Pages/Hackathon"));
const Gallery = lazy(() => import("./Pages/Gallery"));
const ProjectExpo = lazy(() => import("./Pages/ProjectExpo"));
const Register = lazy(() => import("./Pages/Register"));
const ProblemStatement = lazy(() => import("./Pages/ProblemStatement"));
const Team = lazy(() => import("./Pages/Team"));
const Management = lazy(() => import("./Pages/Management"));
const Conference = lazy(() => import("./Pages/Conference"));
const Accommodation = lazy(() => import("./Pages/Accommodation"));
const EventJourney = lazy(() => import("./Pages/EventJourney"));
const CulturalRegister = lazy(() => import("./Pages/CulturalRegister"));
const Cultural = lazy(() => import("./Pages/Cultural"));
const Pursuit = lazy(() => import("./Pages/Pursuit"));
const Vayuvega = lazy(() => import("./Pages/Vayuvega"));
const Pitching = lazy(() => import("./Pages/Pitching"));
const JoinUs = lazy(() => import("./Pages/JoinUs"));
const SupportQR = lazy(() => import("./Pages/SupportQR"));
const TeamPass = lazy(() => import("./Pages/TeamPass"));
const TeamLogin = lazy(() => import("./Pages/TeamLogin"));
const TeamDashboard = lazy(() => import("./Pages/TeamDashboard"));

// Dedicated Coordinator Mobile App & Admin Routes (lazy loaded on demand)
const CoordinatorApp = lazy(() => import("./Pages/CoordinatorApp"));
const Admin = lazy(() => import("./Pages/Admin"));
const FoodScannerPage = lazy(() => import("./Pages/FoodScannerPage"));
const BreakTimer = lazy(() => import("./Pages/BreakTimer"));
const EventDayAdmin = lazy(() => import("./Pages/EventDayAdmin"));
const AdminMaintenance = lazy(() => import("./Pages/AdminMaintenance"));
const AdminAnchoring = lazy(() => import("./Components/AdminAnchoring"));

// Minimal seamless dark fallback for subsequent lazy route transitions
const RouteFallback = () => (
  <div
    style={{
      minHeight: "100vh",
      width: "100%",
      background: "#05060a",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "rgba(243, 190, 114, 0.78)",
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "11px",
      letterSpacing: "0.22em",
      textTransform: "uppercase",
    }}
  >
    LOADING...
  </div>
);

// Security Protected Guard: Block unauthorized access without valid session token
const ProtectedDutyRoute = ({ children }) => {
  const session = authStorage.getAdminSession();
  if (!session?.token) {
    return <Navigate to="/coordinator" replace />;
  }
  return children;
};

// Mounts initial site preloader aware of whether the opening route is a 3D experience
const InitialPreloaderGate = () => {
  const location = useLocation();
  const [showPreloader, setShowPreloader] = useState(() => !hasCompletedInitialPreload());
  const is3DRoute =
    location.pathname === "/" ||
    location.pathname === "" ||
    location.pathname === "/gallery";

  if (!showPreloader) return null;
  return (
    <Preloader
      is3DRoute={is3DRoute}
      onLoaded={() => setShowPreloader(false)}
    />
  );
};

function App() {
  // Sync persistent JWT sessions on application mount
  useEffect(() => {
    authStorage.syncSessions();
  }, []);

  // Detect whether running inside the Capacitor Android APK or in Coordinator App mode
  const [isAppMode, setIsAppMode] = useState(() => {
    if (typeof window === "undefined") return false;
    const isCapacitorNative = Boolean(window.Capacitor?.isNativePlatform?.());
    const isAppHash =
      window.location.hash.startsWith("#/coordinator") ||
      window.location.hash.startsWith("#/app");
    return isCapacitorNative || isAppHash;
  });

  // Listen for hash changes if user navigates between web and coordinator portal
  useEffect(() => {
    const handleHashChange = () => {
      const isCapacitorNative = Boolean(window.Capacitor?.isNativePlatform?.());
      const isAppHash =
        window.location.hash.startsWith("#/coordinator") ||
        window.location.hash.startsWith("#/app");
      setIsAppMode(isCapacitorNative || isAppHash);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // If in Native Android APK Mode: serve the Coordinator App exclusively
  if (isAppMode) {
    return (
      <HashRouter>
        <ScrollToTop />
        <Suspense fallback={<RouteFallback />}>
          <CoordinatorApp />
        </Suspense>
      </HashRouter>
    );
  }

  return (
    <HashRouter>
      <ScrollToTop />
      <InitialPreloaderGate />
      <div>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* PUBLIC WEBSITE (WITH Navbar, Ambient Background, Footer) */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/hackathon" element={<Hackathon />} />
              <Route path="/problem-statement" element={<ProblemStatement />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/projectexpo" element={<ProjectExpo />} />
              <Route path="/conference" element={<Conference />} />
              <Route path="/pursuit" element={<Pursuit />} />
              <Route path="/vayuvega" element={<Vayuvega />} />
              <Route path="/pitching" element={<Pitching />} />
              <Route path="/accommodation" element={<Accommodation />} />
              <Route path="/team" element={<Team />} />
              <Route path="/management" element={<Management />} />
              <Route path="/event-journey" element={<EventJourney />} />
              <Route path="/cultural" element={<Cultural />} />
              <Route path="/join" element={<JoinUs />} />
            </Route>

            {/* Public Standalone Pages */}
            <Route path="/register" element={<Register />} />
            <Route path="/cultural-register" element={<CulturalRegister />} />
            <Route path="/team-pass" element={<TeamPass />} />
            <Route path="/meal-pass" element={<TeamPass />} />
            <Route path="/team-login" element={<TeamLogin />} />
            <Route path="/team/login" element={<TeamLogin />} />
            <Route path="/team-dashboard" element={<TeamDashboard />} />
            <Route path="/team/dashboard" element={<TeamDashboard />} />
            <Route path="/support" element={<SupportQR />} />

            {/* Coordinator Portal Entry */}
            <Route path="/coordinator" element={<CoordinatorApp />} />
            <Route path="/app" element={<CoordinatorApp />} />

            {/* Protected Duty Routes (Redirects to /coordinator if not logged in) */}
            <Route path="/admin" element={<Admin />} />
            <Route
              path="/food-scanner"
              element={
                <ProtectedDutyRoute>
                  <FoodScannerPage />
                </ProtectedDutyRoute>
              }
            />
            <Route
              path="/admin/qr-scanner"
              element={
                <ProtectedDutyRoute>
                  <FoodScannerPage />
                </ProtectedDutyRoute>
              }
            />
            <Route
              path="/admin/break-timer"
              element={
                <ProtectedDutyRoute>
                  <BreakTimer />
                </ProtectedDutyRoute>
              }
            />
            <Route
              path="/admin/event-day"
              element={
                <ProtectedDutyRoute>
                  <EventDayAdmin />
                </ProtectedDutyRoute>
              }
            />
            <Route
              path="/admin/maintenance"
              element={
                <ProtectedDutyRoute>
                  <AdminMaintenance />
                </ProtectedDutyRoute>
              }
            />
            <Route
              path="/admin/anchoring"
              element={
                <ProtectedDutyRoute>
                  <AdminAnchoring />
                </ProtectedDutyRoute>
              }
            />
          </Routes>
        </Suspense>
      </div>
    </HashRouter>
  );
}

export default App;
