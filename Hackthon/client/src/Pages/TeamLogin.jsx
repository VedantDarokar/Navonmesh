import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    FaUserShield,
    FaKey,
    FaLock,
    FaArrowRight,
    FaArrowLeft,
    FaCheckCircle,
    FaExclamationTriangle,
    FaEye,
    FaEyeSlash,
    FaQrcode,
    FaUsers,
    FaFilePowerpoint,
    FaShieldAlt,
    FaUserPlus,
} from 'react-icons/fa';
import Portal3DBackground from '../Components/Portal3DBackground';
import navonmeshLogo from '../assets/navonmesh_official_logo.png';
import { getApiUrl } from '../utils/apiConfig';
import authStorage from '../utils/authStorage';
import '../Styles/team_login.css';

const TeamLogin = () => {
    const navigate = useNavigate();
    const cardRef = useRef(null);

    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [welcomeTeam, setWelcomeTeam] = useState(null);

    // 3D Tilt state for the sign-in vault card
    const [tiltStyle, setTiltStyle] = useState({});

    // Forgot Password Flow
    const [showForgotModal, setShowForgotModal] = useState(false);
    const [forgotStep, setForgotStep] = useState(1); // 1: Enter ID/Email, 2: Enter OTP + New Password
    const [forgotId, setForgotId] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [forgotLoading, setForgotLoading] = useState(false);
    const [forgotError, setForgotError] = useState('');
    const [forgotSuccess, setForgotSuccess] = useState('');
    const [maskedEmail, setMaskedEmail] = useState('');

    const API_URL = getApiUrl();

    const handleCardMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 10;
        const rotateX = (0.5 - y) * 8;
        setTiltStyle({
            transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`,
            '--glow-x': `${(x * 100).toFixed(1)}%`,
            '--glow-y': `${(y * 100).toFixed(1)}%`,
        });
    };

    const handleCardMouseLeave = () => {
        setTiltStyle({
            transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        if (!identifier.trim() || !password.trim()) {
            setError('Please enter both Team ID (e.g. SQUAD001) / Leader Email and Password.');
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/team/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ identifier: identifier.trim(), password: password.trim() }),
            });

            const data = await res.json();
            if (res.ok && data.success) {
                authStorage.setTeamSession({
                    teamToken: data.token,
                    teamData: data.team,
                    teamId: data.team.teamId,
                });
                setWelcomeTeam(data.team);
                setTimeout(() => {
                    navigate('/team-dashboard', { state: { justLoggedIn: true } });
                }, 900);
            } else {
                setError(data.error || 'Invalid credentials. Please check your Team ID or Password.');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError('Server connection error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Step 1: Send OTP
    const handleSendOtp = async (e) => {
        e.preventDefault();
        setForgotError('');
        setForgotSuccess('');
        if (!forgotId.trim()) {
            setForgotError('Please enter your Team ID (e.g. SQUAD001) or Leader Email.');
            return;
        }

        setForgotLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/team/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ identifier: forgotId.trim() }),
            });

            const data = await res.json();
            if (res.ok && data.success) {
                setMaskedEmail(data.maskedEmail);
                setForgotSuccess(data.message);
                setForgotStep(2);
            } else {
                setForgotError(data.error || 'Failed to send reset OTP.');
            }
        } catch (err) {
            setForgotError('Server connection error.');
        } finally {
            setForgotLoading(false);
        }
    };

    // Step 2: Verify OTP and Reset Password
    const handleResetPassword = async (e) => {
        e.preventDefault();
        setForgotError('');
        if (!otp.trim() || !newPassword.trim()) {
            setForgotError('Please enter the 6-digit OTP and your new password.');
            return;
        }

        if (newPassword.length < 6) {
            setForgotError('Password must be at least 6 characters long.');
            return;
        }

        setForgotLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/team/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    identifier: forgotId.trim(),
                    otp: otp.trim(),
                    newPassword: newPassword.trim(),
                }),
            });

            const data = await res.json();
            if (res.ok && data.success) {
                setForgotSuccess('Password reset successfully! Logging you in with your new credentials...');
                setPassword(newPassword);
                setIdentifier(forgotId);
                setTimeout(() => {
                    setShowForgotModal(false);
                    setForgotStep(1);
                    setOtp('');
                    setNewPassword('');
                    setForgotSuccess('');
                }, 1100);
            } else {
                setForgotError(data.error || 'Failed to reset password.');
            }
        } catch (err) {
            setForgotError('Server connection error.');
        } finally {
            setForgotLoading(false);
        }
    };

    return (
        <div className="team-login-3d-shell">
            <Portal3DBackground variant="login" />
            <div className="portal-ambient-vignette" aria-hidden="true" />

            {/* Top Floating HUD Bar */}
            <header className="portal-top-hud">
                <button
                    type="button"
                    className="portal-back-3d-btn"
                    onClick={() => navigate('/')}
                >
                    <FaArrowLeft />
                    <span>BACK TO 3D WORLD</span>
                </button>

                <Link to="/" className="portal-brand-center">
                    <img src={navonmeshLogo} alt="Navonmesh '27" className="portal-brand-logo" />
                    <span className="portal-brand-sub">SSGMCE · SHEGAON</span>
                </Link>

                <Link to="/register" className="portal-signup-pill">
                    <FaUserPlus />
                    <span>REGISTER TEAM</span>
                </Link>
            </header>

            {/* Main 3D Split Stage */}
            <main className="team-login-stage">
                {/* Left Identity & Capabilities Column */}
                <section className="login-showcase-col">
                    <div className="login-eyebrow-pill">
                        <span className="eyebrow-dot" />
                        <span>NAVONMESH &apos;27 · TEAM ACCESS VAULT</span>
                    </div>

                    <h1 className="login-hero-title">
                        COMMAND YOUR <span className="gold-text-accent">SQUAD</span>
                    </h1>

                    <p className="login-hero-copy">
                        Sign in with your official Team ID and password to enter your 3D Team Command Portal — manage your roster, download dynamic QR meal passes, and upload your presentation deck.
                    </p>

                    <div className="login-feature-grid">
                        <div className="login-feature-chip">
                            <div className="chip-icon-box"><FaQrcode /></div>
                            <div>
                                <h4>Dynamic QR Passes</h4>
                                <p>Download individual meal &amp; event QR passes</p>
                            </div>
                        </div>
                        <div className="login-feature-chip">
                            <div className="chip-icon-box"><FaUsers /></div>
                            <div>
                                <h4>Team Roster Editor</h4>
                                <p>Add, edit, or swap team members anytime</p>
                            </div>
                        </div>
                        <div className="login-feature-chip">
                            <div className="chip-icon-box"><FaFilePowerpoint /></div>
                            <div>
                                <h4>Official PPT Upload</h4>
                                <p>Submit .ppt, .pptx, or .pdf directly to Drive</p>
                            </div>
                        </div>
                        <div className="login-feature-chip">
                            <div className="chip-icon-box"><FaShieldAlt /></div>
                            <div>
                                <h4>Instant Admin Sync</h4>
                                <p>Real-time problem statement &amp; security control</p>
                            </div>
                        </div>
                    </div>

                    <div className="login-new-team-strip">
                        <span>Haven&apos;t registered your squad yet?</span>
                        <Link to="/register" className="login-register-cta">
                            <span>CREATE NEW TEAM</span>
                            <span className="cta-arrow-orb"><FaArrowRight /></span>
                        </Link>
                    </div>
                </section>

                {/* Right 3D Mouse-Tilt Glassmorphic Auth Card */}
                <section className="login-card-col">
                    <div
                        ref={cardRef}
                        className={`team-login-3d-card ${welcomeTeam ? 'welcome-unlocked' : ''}`}
                        style={tiltStyle}
                        onMouseMove={handleCardMouseMove}
                        onMouseLeave={handleCardMouseLeave}
                    >
                        <div className="card-spotlight-layer" aria-hidden="true" />
                        <span className="hud-corner tl" aria-hidden="true" />
                        <span className="hud-corner tr" aria-hidden="true" />
                        <span className="hud-corner bl" aria-hidden="true" />
                        <span className="hud-corner br" aria-hidden="true" />

                        {welcomeTeam ? (
                            <div className="welcome-unlock-state">
                                <div className="unlock-orb">
                                    <FaCheckCircle />
                                </div>
                                <span className="unlock-badge">{welcomeTeam.teamId || 'SQUAD VERIFIED'}</span>
                                <h2>WELCOME, {welcomeTeam.teamName}!</h2>
                                <p>
                                    Identity verified for <strong>{welcomeTeam.event}</strong>. Opening your 3D Team Command Portal...
                                </p>
                                <div className="unlock-progress-track">
                                    <div className="unlock-progress-fill" />
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="login-card-top">
                                    <div className="login-emblem-ring">
                                        <FaUserShield />
                                    </div>
                                    <span className="login-card-kicker">SQUAD AUTHENTICATION</span>
                                    <h2>TEAM SIGN IN</h2>
                                    <p className="login-card-sub">
                                        Enter your registered Team ID (e.g. <code>SQUAD001</code>) or Leader Email &amp; Password.
                                    </p>
                                </div>

                                <form onSubmit={handleLogin} className="team-auth-3d-form">
                                    {error && (
                                        <div className="auth-3d-alert error">
                                            <FaExclamationTriangle />
                                            <span>{error}</span>
                                        </div>
                                    )}

                                    <div className="auth-field-group">
                                        <label htmlFor="team-identifier-input">TEAM ID OR LEADER EMAIL</label>
                                        <div className="auth-input-shell">
                                            <FaKey className="auth-field-icon" />
                                            <input
                                                id="team-identifier-input"
                                                type="text"
                                                placeholder="SQUAD001 or leader@gmail.com"
                                                value={identifier}
                                                onChange={(e) => setIdentifier(e.target.value)}
                                                autoComplete="username"
                                                autoFocus
                                            />
                                        </div>
                                    </div>

                                    <div className="auth-field-group">
                                        <div className="auth-label-row">
                                            <label htmlFor="team-password-input">TEAM PASSWORD</label>
                                            <button
                                                type="button"
                                                className="forgot-3d-link"
                                                onClick={() => {
                                                    setShowForgotModal(true);
                                                    setForgotStep(1);
                                                    setForgotError('');
                                                    setForgotSuccess('');
                                                }}
                                            >
                                                Forgot Password?
                                            </button>
                                        </div>
                                        <div className="auth-input-shell">
                                            <FaLock className="auth-field-icon" />
                                            <input
                                                id="team-password-input"
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Enter your team password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                autoComplete="current-password"
                                            />
                                            <button
                                                type="button"
                                                className="password-eye-btn"
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            >
                                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                                            </button>
                                        </div>
                                    </div>

                                    <button type="submit" className="team-login-3d-btn" disabled={loading}>
                                        <span>{loading ? 'AUTHENTICATING SQUAD...' : 'SIGN IN TO COMMAND PORTAL'}</span>
                                        <span className="btn-orb-arrow">
                                            <FaArrowRight />
                                        </span>
                                    </button>
                                </form>

                                <div className="login-card-footer">
                                    <p>
                                        Credentials (<code>SQUAD###</code> &amp; password) were emailed to your team leader&apos;s Gmail upon registration.
                                    </p>
                                    <Link to="/register" className="mobile-register-link">
                                        New Team? Register for Navonmesh &apos;27 →
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                </section>
            </main>

            {/* Forgot Password OTP Modal */}
            {showForgotModal && (
                <div className="forgot-3d-overlay" onClick={() => setShowForgotModal(false)}>
                    <div className="forgot-3d-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="forgot-3d-header">
                            <h3><FaKey /> RESET TEAM PASSWORD</h3>
                            <button
                                type="button"
                                className="close-forgot-3d"
                                onClick={() => setShowForgotModal(false)}
                                aria-label="Close"
                            >
                                ✕
                            </button>
                        </div>

                        {forgotError && (
                            <div className="auth-3d-alert error">
                                <FaExclamationTriangle />
                                <span>{forgotError}</span>
                            </div>
                        )}
                        {forgotSuccess && (
                            <div className="auth-3d-alert success">
                                <FaCheckCircle />
                                <span>{forgotSuccess}</span>
                            </div>
                        )}

                        {forgotStep === 1 ? (
                            <form onSubmit={handleSendOtp} className="forgot-3d-form">
                                <p className="forgot-3d-desc">
                                    Enter your Team ID (e.g. <strong>SQUAD001</strong>) or registered Leader Email. We will dispatch a 6-digit verification OTP to the leader&apos;s Gmail.
                                </p>
                                <div className="auth-field-group">
                                    <label>TEAM ID OR LEADER EMAIL</label>
                                    <div className="auth-input-shell">
                                        <FaKey className="auth-field-icon" />
                                        <input
                                            type="text"
                                            placeholder="e.g. SQUAD001 or leader@gmail.com"
                                            value={forgotId}
                                            onChange={(e) => setForgotId(e.target.value)}
                                            autoFocus
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="forgot-3d-submit" disabled={forgotLoading}>
                                    {forgotLoading ? 'DISPATCHING OTP...' : 'SEND RESET OTP TO GMAIL'}
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleResetPassword} className="forgot-3d-form">
                                <p className="forgot-3d-desc">
                                    An OTP was sent to <strong>{maskedEmail}</strong>. Enter the 6-digit code and choose a new password below.
                                </p>
                                <div className="auth-field-group">
                                    <label>6-DIGIT OTP</label>
                                    <input
                                        type="text"
                                        maxLength="6"
                                        placeholder="482910"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        className="otp-3d-input"
                                        autoFocus
                                    />
                                </div>
                                <div className="auth-field-group">
                                    <label>NEW PASSWORD (MIN. 6 CHARACTERS)</label>
                                    <div className="auth-input-shell">
                                        <FaLock className="auth-field-icon" />
                                        <input
                                            type="password"
                                            placeholder="Enter new password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="forgot-3d-submit" disabled={forgotLoading}>
                                    {forgotLoading ? 'VERIFYING & RESETTING...' : 'SET NEW PASSWORD'}
                                </button>
                                <button
                                    type="button"
                                    className="resend-otp-3d"
                                    onClick={handleSendOtp}
                                    disabled={forgotLoading}
                                >
                                    Didn&apos;t receive the OTP? Resend
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TeamLogin;
