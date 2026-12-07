import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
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
    FaTimes,
} from 'react-icons/fa';
import navonmeshLogo from '../assets/navonmesh_official_logo.png';
import { getApiUrl } from '../utils/apiConfig';
import authStorage from '../utils/authStorage';
import '../Styles/team_login.css';

const TeamLogin = () => {
    const navigate = useNavigate();
    const existingSession = authStorage.getTeamSession();

    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [welcomeTeam, setWelcomeTeam] = useState(null);

    // Forgot Password Flow
    const [showForgotModal, setShowForgotModal] = useState(false);
    const [forgotStep, setForgotStep] = useState(1); // 1: Enter ID/Email, 2: Enter OTP + New Password
    const [forgotId, setForgotId] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [forgotLoading, setForgotLoading] = useState(false);
    const [forgotError, setForgotError] = useState('');
    const [forgotSuccess, setForgotSuccess] = useState('');
    const [maskedEmail, setMaskedEmail] = useState('');

    const API_URL = getApiUrl();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        if (!identifier.trim() || !password.trim()) {
            setError('Please enter both Team ID (e.g. SQUAD001) or Leader Email and Password.');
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
                }, 750);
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
        } catch {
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
                setForgotSuccess('Password reset successfully! You can now sign in with your new password.');
                setPassword(newPassword);
                setIdentifier(forgotId);
                setTimeout(() => {
                    setShowForgotModal(false);
                    setForgotStep(1);
                    setOtp('');
                    setNewPassword('');
                    setForgotSuccess('');
                }, 1000);
            } else {
                setForgotError(data.error || 'Failed to reset password.');
            }
        } catch {
            setForgotError('Server connection error.');
        } finally {
            setForgotLoading(false);
        }
    };

    return (
        <div className="tl-page">
            {/* Clean 2D Top Bar */}
            <header className="tl-topbar">
                <button
                    type="button"
                    className="tl-back-btn"
                    onClick={() => navigate('/')}
                >
                    <FaArrowLeft />
                    <span>Back to Website</span>
                </button>

                <Link to="/" className="tl-brand">
                    <img src={navonmeshLogo} alt="Navonmesh '27" className="tl-brand-logo" />
                    <span className="tl-brand-sub">SSGMCE · SHEGAON</span>
                </Link>

                <Link to="/register" className="tl-register-pill">
                    <FaUserPlus />
                    <span>Register Team</span>
                </Link>
            </header>

            {/* Centered 2D Two-Column Layout */}
            <main className="tl-main">
                {/* Left Info Column */}
                <section className="tl-intro-col">
                    <div className="tl-kicker">
                        <span className="tl-kicker-dot" />
                        <span>Navonmesh &apos;27 · Team Portal</span>
                    </div>

                    <h1 className="tl-heading">
                        Manage your team in <span className="tl-accent">one simple place</span>
                    </h1>

                    <p className="tl-lead">
                        Sign in with your Team ID or registered leader email to update your roster, download individual QR meal passes, and upload your presentation deck.
                    </p>

                    <div className="tl-features">
                        <div className="tl-feature-item">
                            <div className="tl-feature-icon"><FaQrcode /></div>
                            <div>
                                <h3>QR Meal Passes</h3>
                                <p>View live meal status and download high-res passes for every member.</p>
                            </div>
                        </div>

                        <div className="tl-feature-item">
                            <div className="tl-feature-icon"><FaUsers /></div>
                            <div>
                                <h3>Team Roster</h3>
                                <p>Add, edit, or swap team members and update contact details anytime.</p>
                            </div>
                        </div>

                        <div className="tl-feature-item">
                            <div className="tl-feature-icon"><FaFilePowerpoint /></div>
                            <div>
                                <h3>PPT Submission</h3>
                                <p>Upload or replace your .ppt, .pptx, or .pdf deck directly to Drive.</p>
                            </div>
                        </div>

                        <div className="tl-feature-item">
                            <div className="tl-feature-icon"><FaShieldAlt /></div>
                            <div>
                                <h3>Live Admin Sync</h3>
                                <p>Changes sync instantly with official event rosters and QR scanners.</p>
                            </div>
                        </div>
                    </div>

                    <div className="tl-new-team">
                        <span>Haven&apos;t registered your team yet?</span>
                        <Link to="/register" className="tl-new-team-link">
                            <span>Create a new team</span>
                            <FaArrowRight />
                        </Link>
                    </div>
                </section>

                {/* Right 2D Sign-In Card */}
                <section className="tl-card-col">
                    <div className="tl-card">
                        {welcomeTeam ? (
                            <div className="tl-welcome">
                                <div className="tl-welcome-icon">
                                    <FaCheckCircle />
                                </div>
                                <span className="tl-welcome-id">{welcomeTeam.teamId || 'VERIFIED'}</span>
                                <h2>Welcome, {welcomeTeam.teamName}!</h2>
                                <p>
                                    Signed in for <strong>{welcomeTeam.event}</strong>. Opening your Team Dashboard...
                                </p>
                                <div className="tl-progress-bar">
                                    <div className="tl-progress-fill" />
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="tl-card-header">
                                    <h2>Team Sign In</h2>
                                    <p>
                                        Enter your Team ID (e.g. <code>SQUAD001</code>) or Leader Email and Password.
                                    </p>
                                </div>

                                {existingSession?.teamData && (
                                    <div className="tl-session-banner">
                                        <div>
                                            <span className="tl-session-label">Active session found</span>
                                            <strong>
                                                {existingSession.teamData.teamName || existingSession.teamId}
                                            </strong>
                                        </div>
                                        <button
                                            type="button"
                                            className="tl-session-btn"
                                            onClick={() => navigate('/team-dashboard')}
                                        >
                                            <span>Open Dashboard</span>
                                            <FaArrowRight />
                                        </button>
                                    </div>
                                )}

                                <form onSubmit={handleLogin} className="tl-form">
                                    {error && (
                                        <div className="tl-alert tl-alert--error">
                                            <FaExclamationTriangle />
                                            <span>{error}</span>
                                        </div>
                                    )}

                                    <div className="tl-field">
                                        <label htmlFor="team-identifier-input">Team ID or Leader Email</label>
                                        <div className="tl-input-wrap">
                                            <FaKey className="tl-input-icon" />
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

                                    <div className="tl-field">
                                        <div className="tl-label-row">
                                            <label htmlFor="team-password-input">Password</label>
                                            <button
                                                type="button"
                                                className="tl-forgot-link"
                                                onClick={() => {
                                                    setShowForgotModal(true);
                                                    setForgotStep(1);
                                                    setForgotError('');
                                                    setForgotSuccess('');
                                                }}
                                            >
                                                Forgot password?
                                            </button>
                                        </div>
                                        <div className="tl-input-wrap">
                                            <FaLock className="tl-input-icon" />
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
                                                className="tl-eye-btn"
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            >
                                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                                            </button>
                                        </div>
                                    </div>

                                    <button type="submit" className="tl-submit-btn" disabled={loading}>
                                        <span>{loading ? 'Signing in...' : 'Sign In to Dashboard'}</span>
                                        <FaArrowRight />
                                    </button>
                                </form>

                                <div className="tl-card-footer">
                                    <p>
                                        Your Team ID (<code>SQUAD###</code>) and password were emailed to your team leader upon registration.
                                    </p>
                                    <Link to="/register" className="tl-mobile-register">
                                        New team? Register for Navonmesh &apos;27 →
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                </section>
            </main>

            {/* Forgot Password Modal */}
            {showForgotModal && (
                <div className="tl-modal-overlay" onClick={() => setShowForgotModal(false)}>
                    <div className="tl-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="tl-modal-header">
                            <h3>Reset Team Password</h3>
                            <button
                                type="button"
                                className="tl-modal-close"
                                onClick={() => setShowForgotModal(false)}
                                aria-label="Close"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {forgotError && (
                            <div className="tl-alert tl-alert--error">
                                <FaExclamationTriangle />
                                <span>{forgotError}</span>
                            </div>
                        )}
                        {forgotSuccess && (
                            <div className="tl-alert tl-alert--success">
                                <FaCheckCircle />
                                <span>{forgotSuccess}</span>
                            </div>
                        )}

                        {forgotStep === 1 ? (
                            <form onSubmit={handleSendOtp} className="tl-form">
                                <p className="tl-modal-desc">
                                    Enter your Team ID (e.g. <strong>SQUAD001</strong>) or registered leader email. We will send a 6-digit OTP to your leader&apos;s inbox.
                                </p>
                                <div className="tl-field">
                                    <label htmlFor="forgot-id-input">Team ID or Leader Email</label>
                                    <div className="tl-input-wrap">
                                        <FaKey className="tl-input-icon" />
                                        <input
                                            id="forgot-id-input"
                                            type="text"
                                            placeholder="SQUAD001 or leader@gmail.com"
                                            value={forgotId}
                                            onChange={(e) => setForgotId(e.target.value)}
                                            autoFocus
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="tl-submit-btn" disabled={forgotLoading}>
                                    <span>{forgotLoading ? 'Sending OTP...' : 'Send Reset OTP'}</span>
                                    <FaArrowRight />
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleResetPassword} className="tl-form">
                                <p className="tl-modal-desc">
                                    An OTP was sent to <strong>{maskedEmail}</strong>. Enter the 6-digit code and choose a new password.
                                </p>
                                <div className="tl-field">
                                    <label htmlFor="forgot-otp-input">6-Digit OTP</label>
                                    <input
                                        id="forgot-otp-input"
                                        type="text"
                                        maxLength="6"
                                        placeholder="000000"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        className="tl-otp-input"
                                        autoFocus
                                    />
                                </div>
                                <div className="tl-field">
                                    <label htmlFor="forgot-newpass-input">New Password (min. 6 characters)</label>
                                    <div className="tl-input-wrap">
                                        <FaLock className="tl-input-icon" />
                                        <input
                                            id="forgot-newpass-input"
                                            type={showNewPassword ? 'text' : 'password'}
                                            placeholder="Enter new password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                        />
                                        <button
                                            type="button"
                                            className="tl-eye-btn"
                                            onClick={() => setShowNewPassword((prev) => !prev)}
                                            aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                                        >
                                            {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                                        </button>
                                    </div>
                                </div>
                                <button type="submit" className="tl-submit-btn" disabled={forgotLoading}>
                                    <span>{forgotLoading ? 'Resetting password...' : 'Set New Password'}</span>
                                    <FaArrowRight />
                                </button>
                                <button
                                    type="button"
                                    className="tl-resend-btn"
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
