import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
    FaUsers,
    FaQrcode,
    FaLock,
    FaSave,
    FaSignOutAlt,
    FaPlus,
    FaTrash,
    FaCheckCircle,
    FaExclamationTriangle,
    FaUtensils,
    FaDownload,
    FaFilePowerpoint,
    FaCloudUploadAlt,
    FaExternalLinkAlt,
    FaArrowLeft,
    FaSyncAlt,
    FaUniversity,
    FaCrown,
    FaLayerGroup,
} from 'react-icons/fa';
import Portal3DBackground from '../Components/Portal3DBackground';
import PassSaveModal from '../Components/PassSaveModal';
import navonmeshLogo from '../assets/navonmesh_official_logo.png';
import { getApiUrl } from '../utils/apiConfig';
import authStorage from '../utils/authStorage';
import { savePassImage } from '../utils/passSaver';
import '../Styles/team_dashboard.css';

const TeamDashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [team, setTeam] = useState(null);
    const [activeTab, setActiveTab] = useState('members'); // 'members' | 'passes' | 'ppt' | 'security'
    const [loading, setLoading] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState('');
    const [saveError, setSaveError] = useState('');
    const [justLoggedIn] = useState(Boolean(location.state?.justLoggedIn));

    // Passes state
    const [passesData, setPassesData] = useState(null);
    const [passesLoading, setPassesLoading] = useState(false);
    const [selectedPassModal, setSelectedPassModal] = useState({
        isOpen: false,
        passDataUrl: '',
        passFile: null,
        participantName: '',
        fileName: '',
    });

    // Editable form state
    const [teamName, setTeamName] = useState('');
    const [college, setCollege] = useState('');
    const [leaderName, setLeaderName] = useState('');
    const [leaderPhone, setLeaderPhone] = useState('');
    const [problemStatement, setProblemStatement] = useState('');
    const [members, setMembers] = useState([]);

    // Security state
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [passMsg, setPassMsg] = useState('');
    const [passErr, setPassErr] = useState('');

    // PPT Submission state
    const [pptFile, setPptFile] = useState(null);
    const [pptDragging, setPptDragging] = useState(false);
    const [pptUploading, setPptUploading] = useState(false);
    const [pptMsg, setPptMsg] = useState('');
    const [pptErr, setPptErr] = useState('');

    const API_URL = getApiUrl();

    useEffect(() => {
        const teamSession = authStorage.getTeamSession();
        if (!teamSession?.teamData) {
            navigate('/team-login');
            return;
        }
        loadTeamProfile(teamSession.teamData.id || teamSession.teamData._id);
    }, []);

    const loadTeamProfile = async (id) => {
        try {
            const res = await fetch(`${API_URL}/api/team/profile/${id}`);
            const data = await res.json();
            if (res.ok && data.success) {
                setTeam(data.team);
                authStorage.setTeamSession({
                    teamToken: localStorage.getItem('teamToken') || sessionStorage.getItem('teamToken'),
                    teamData: data.team,
                    teamId: data.team.teamId,
                });

                // Populate form
                setTeamName(data.team.teamName || '');
                setCollege(data.team.college || '');
                setLeaderName(data.team.leaderName || '');
                setLeaderPhone(data.team.leaderPhone || '');
                setProblemStatement(data.team.problemStatement || '');
                setMembers(data.team.members || []);

                // Load dynamic passes for this team
                loadPasses(data.team.teamId || data.team.leaderPhone, data.team);
            }
        } catch (e) {
            console.error('Failed to reload team profile:', e);
        }
    };

    const loadPasses = async (identifier, teamOverride = null) => {
        const activeTeam = teamOverride || team;
        const targetId = identifier || activeTeam?.teamId || activeTeam?.id || activeTeam?._id || activeTeam?.leaderPhone;
        if (!targetId) return;
        setPassesLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/food/participant-pass`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    identifier: String(targetId).trim(),
                    teamId: activeTeam?.teamId,
                    id: activeTeam?.id || activeTeam?._id,
                }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setPassesData(data);
            }
        } catch (e) {
            console.error('Passes load error:', e);
        } finally {
            setPassesLoading(false);
        }
    };

    const downloadPassImage = (participant, currentTeam) => {
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 860;
        const ctx = canvas.getContext('2d');

        // Obsidian 3D Vault Gradient Background
        const bgGrad = ctx.createLinearGradient(0, 0, 640, 860);
        bgGrad.addColorStop(0, '#0c0907');
        bgGrad.addColorStop(0.5, '#070609');
        bgGrad.addColorStop(1, '#120b06');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 640, 860);

        // Subtle Gold Outer Border Frame
        ctx.strokeStyle = 'rgba(243, 190, 114, 0.55)';
        ctx.lineWidth = 3;
        ctx.strokeRect(18, 18, 604, 824);

        // Copper-Gold Header Band
        const headerGrad = ctx.createLinearGradient(0, 0, 640, 160);
        headerGrad.addColorStop(0, '#3a220e');
        headerGrad.addColorStop(0.5, '#6a3e18');
        headerGrad.addColorStop(1, '#2a1709');
        ctx.fillStyle = headerGrad;
        ctx.fillRect(20, 20, 600, 136);

        // Gold Bottom Divider on Header
        const lineGrad = ctx.createLinearGradient(40, 156, 600, 156);
        lineGrad.addColorStop(0, 'rgba(243, 190, 114, 0.1)');
        lineGrad.addColorStop(0.5, '#ffd38a');
        lineGrad.addColorStop(1, 'rgba(243, 190, 114, 0.1)');
        ctx.fillStyle = lineGrad;
        ctx.fillRect(20, 154, 600, 3);

        // Title
        ctx.fillStyle = '#ffe3b0';
        ctx.font = 'bold 32px "Orbitron", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText("NAVONMESH '27", 320, 74);

        ctx.font = 'bold 14px Arial, sans-serif';
        ctx.fillStyle = '#f6eee2';
        ctx.fillText('OFFICIAL DYNAMIC QR PASS · SSGMCE SHEGAON', 320, 112);

        // Participant Name
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 28px Arial, sans-serif';
        ctx.fillText(participant.name || 'Participant', 320, 218);

        // Role & Team
        ctx.font = 'bold 17px Arial, sans-serif';
        ctx.fillStyle = '#f3be72';
        ctx.fillText(`${participant.role || 'Member'}  •  Team: ${currentTeam?.teamName || team?.teamName || ''}`, 320, 254);

        // College
        ctx.font = '14px Arial, sans-serif';
        ctx.fillStyle = '#b9afa2';
        ctx.fillText(participant.college || team?.college || 'SSGMCE Shegaon', 320, 286);

        // QR Code
        const img = new Image();
        img.onload = async () => {
            // Gold-rimmed white card for QR
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.roundRect(170, 320, 300, 300, 18);
            ctx.fill();

            ctx.strokeStyle = '#f3be72';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.roundRect(170, 320, 300, 300, 18);
            ctx.stroke();

            ctx.drawImage(img, 188, 338, 264, 264);

            // Participant ID Pill
            ctx.fillStyle = 'rgba(243, 190, 114, 0.16)';
            ctx.beginPath();
            ctx.roundRect(190, 646, 260, 42, 21);
            ctx.fill();
            ctx.strokeStyle = 'rgba(243, 190, 114, 0.6)';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.fillStyle = '#ffd38a';
            ctx.font = 'bold 18px monospace';
            ctx.fillText(participant.participantId || 'NAV27-PASS', 320, 673);

            // Meal rules
            ctx.fillStyle = '#c8bfb2';
            ctx.font = '13px Arial, sans-serif';
            ctx.fillText('Valid for 1 scan per meal slot (Breakfast · Lunch · Dinner)', 320, 732);
            ctx.fillStyle = '#f3be72';
            ctx.fillText('Breakfast: 8:00–9:30 AM  |  Lunch: 11:00 AM–2:00 PM  |  Dinner: 7:00–9:30 PM', 320, 760);

            ctx.fillStyle = '#7e766b';
            ctx.font = '12px monospace';
            ctx.fillText(`SQUAD ID: ${currentTeam?.teamId || team?.teamId || 'NAV27'}  •  ${currentTeam?.event || team?.event || 'NAVONMESH'}`, 320, 808);

            const fileName = `Navonmesh27_Pass_${(participant.name || 'Member').replace(/\s+/g, '_')}_${participant.participantId || 'ID'}.png`;
            const saveRes = await savePassImage(canvas, fileName, participant.name);

            setSelectedPassModal({
                isOpen: true,
                passDataUrl: saveRes.dataUrl || canvas.toDataURL('image/png'),
                passFile: saveRes.file || null,
                participantName: participant.name,
                fileName,
            });
        };
        img.src = participant.qrCodeUrl;
    };

    const downloadAllPasses = () => {
        if (!passesData || !passesData.participants) return;
        passesData.participants.forEach((p, idx) => {
            setTimeout(() => {
                downloadPassImage(p, passesData.team || team);
            }, idx * 450);
        });
    };

    const handleLogout = () => {
        authStorage.clearTeamSession();
        navigate('/team-login');
    };

    // Member array operations
    const handleMemberChange = (index, field, value) => {
        const updated = [...members];
        updated[index] = { ...updated[index], [field]: value };
        setMembers(updated);
    };

    const handleAddMember = () => {
        if (members.length >= 3) {
            alert('A maximum of 4 total members (1 Leader + 3 Members) is permitted.');
            return;
        }
        setMembers([...members, { name: '', email: '', phone: '', college: college || '' }]);
    };

    const handleRemoveMember = (index) => {
        if (window.confirm('Are you sure you want to remove this member from your squad?')) {
            const updated = members.filter((_, i) => i !== index);
            setMembers(updated);
        }
    };

    // Submit Updates
    const handleSaveUpdates = async (e) => {
        e.preventDefault();
        setSaveSuccess('');
        setSaveError('');
        setLoading(true);

        try {
            const res = await fetch(`${API_URL}/api/team/update`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    teamId: team.teamId || team.id,
                    teamName,
                    leaderName,
                    leaderPhone,
                    college,
                    members,
                    problemStatement,
                }),
            });

            const data = await res.json();
            if (res.ok && data.success) {
                setSaveSuccess(data.message);
                loadTeamProfile(team.id || team._id);
                loadPasses(team.teamId || team.leaderPhone || team.id);
            } else {
                setSaveError(data.error || 'Failed to update team details.');
            }
        } catch (err) {
            setSaveError('Network error saving updates.');
        } finally {
            setLoading(false);
        }
    };

    // Handle Password Change
    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPassMsg('');
        setPassErr('');

        if (!currentPassword || !newPassword) {
            setPassErr('Please fill in both current and new password.');
            return;
        }

        try {
            const res = await fetch(`${API_URL}/api/team/change-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    teamId: team.teamId || team.id,
                    currentPassword,
                    newPassword,
                }),
            });

            const data = await res.json();
            if (res.ok && data.success) {
                setPassMsg('Password updated successfully!');
                setCurrentPassword('');
                setNewPassword('');
            } else {
                setPassErr(data.error || 'Failed to change password.');
            }
        } catch (err) {
            setPassErr('Network error updating password.');
        }
    };

    const validateAndSetPptFile = (file) => {
        setPptMsg('');
        setPptErr('');
        if (!file) {
            setPptFile(null);
            return;
        }
        const nameLower = file.name.toLowerCase();
        if (!nameLower.endsWith('.ppt') && !nameLower.endsWith('.pptx') && !nameLower.endsWith('.pdf')) {
            setPptErr('Please select a valid .ppt, .pptx, or .pdf file.');
            setPptFile(null);
            return;
        }
        if (file.size > 25 * 1024 * 1024) {
            setPptErr('File size exceeds the 25 MB limit. Please compress images or export a smaller PDF/PPTX.');
            setPptFile(null);
            return;
        }
        setPptFile(file);
    };

    const handlePptFileChange = (e) => {
        validateAndSetPptFile(e.target.files?.[0]);
    };

    const handlePptDrop = (e) => {
        e.preventDefault();
        setPptDragging(false);
        const droppedFile = e.dataTransfer?.files?.[0];
        validateAndSetPptFile(droppedFile);
    };

    const handlePptUpload = async (e) => {
        e.preventDefault();
        if (!pptFile || !team) return;

        setPptMsg('');
        setPptErr('');
        setPptUploading(true);

        try {
            const base64Data = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(new Error('Failed to read selected file.'));
                reader.readAsDataURL(pptFile);
            });

            const res = await fetch(`${API_URL}/api/team/upload-ppt`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    teamId: team.teamId || team.id,
                    fileName: pptFile.name,
                    mimeType: pptFile.type || 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                    base64Data,
                }),
            });

            const data = await res.json();
            if (res.ok && data.success) {
                const updatedTeam = { ...team, pptSubmission: data.pptSubmission };
                setTeam(updatedTeam);
                authStorage.setTeamSession({
                    teamToken: localStorage.getItem('teamToken') || sessionStorage.getItem('teamToken'),
                    teamData: updatedTeam,
                    teamId: updatedTeam.teamId,
                });
                setPptMsg('Presentation uploaded to official Google Drive successfully!');
                setPptFile(null);
            } else {
                setPptErr(data.error || 'Failed to upload presentation.');
            }
        } catch (err) {
            setPptErr(err.message || 'Network error while uploading presentation.');
        } finally {
            setPptUploading(false);
        }
    };

    if (!team) {
        return (
            <div className="team-dashboard-3d-shell">
                <Portal3DBackground variant="dashboard" />
                <div className="team-dashboard-loading">
                    <div className="loader-orbit" />
                    <p>SYNCHRONIZING 3D COMMAND VAULT...</p>
                </div>
            </div>
        );
    }

    const isPsLocked = (team.psChangeCount || 0) >= 1;
    const isDeadlinePassed = team.psDeadline && new Date() > new Date(team.psDeadline);
    const totalSquadMembers = members.length + 1;
    const passesCount = passesData?.participants?.length || totalSquadMembers;
    const hasPptUploaded = Boolean(team.pptSubmission?.viewUrl);

    return (
        <div className="team-dashboard-3d-shell">
            <Portal3DBackground variant="dashboard" />
            <div className="dash-ambient-vignette" aria-hidden="true" />

            {/* Top Floating HUD Bar */}
            <header className="dash-top-hud">
                <button
                    type="button"
                    className="dash-back-world-btn"
                    onClick={() => navigate('/')}
                >
                    <FaArrowLeft />
                    <span>3D WORLD</span>
                </button>

                <Link to="/" className="dash-brand-lockup">
                    <img src={navonmeshLogo} alt="Navonmesh '27" className="dash-brand-logo" />
                </Link>

                <button
                    type="button"
                    className="dash-logout-pill"
                    onClick={handleLogout}
                    title="Sign Out"
                >
                    <FaSignOutAlt />
                    <span>SIGN OUT</span>
                </button>
            </header>

            <div className="team-dashboard-inner">
                {/* 3D Welcome Hero Banner */}
                <section className={`welcome-hero-banner ${justLoggedIn ? 'fresh-login' : ''}`}>
                    <span className="hud-corner tl" aria-hidden="true" />
                    <span className="hud-corner tr" aria-hidden="true" />
                    <span className="hud-corner bl" aria-hidden="true" />
                    <span className="hud-corner br" aria-hidden="true" />

                    <div className="welcome-hero-top">
                        <div className="welcome-identity">
                            <div className="welcome-badges-row">
                                <span className="squad-id-badge">{team.teamId || 'SQUAD'}</span>
                                <span className="event-edition-badge">
                                    {team.event} · NAVONMESH {team.edition || '2027'}
                                </span>
                            </div>
                            <h1 className="welcome-team-heading">
                                WELCOME, <span className="gold-text-accent">TEAM {team.teamName}</span>
                            </h1>
                            <div className="welcome-meta-strip">
                                <span><FaCrown /> Leader: <strong>{team.leaderName}</strong></span>
                                <span><FaUniversity /> {team.college || 'SSGMCE Shegaon'}</span>
                            </div>
                        </div>

                        <div className="welcome-quick-actions">
                            <button
                                type="button"
                                className="quick-gold-btn"
                                onClick={() => {
                                    setActiveTab('passes');
                                    loadPasses(team?.teamId || team?.leaderPhone || team?.id);
                                }}
                            >
                                <FaQrcode />
                                <span>GET QR PASSES</span>
                            </button>
                            <button
                                type="button"
                                className="quick-outline-btn"
                                onClick={() => setActiveTab('ppt')}
                            >
                                <FaFilePowerpoint />
                                <span>{hasPptUploaded ? 'VIEW / UPDATE PPT' : 'UPLOAD PPT'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Telemetry Stat Strip */}
                    <div className="welcome-stats-grid">
                        <button
                            type="button"
                            className={`telemetry-card ${activeTab === 'members' ? 'selected' : ''}`}
                            onClick={() => setActiveTab('members')}
                        >
                            <div className="telemetry-icon"><FaUsers /></div>
                            <div className="telemetry-info">
                                <span className="telemetry-label">SQUAD ROSTER</span>
                                <strong>{totalSquadMembers} / 4 Members</strong>
                            </div>
                        </button>

                        <button
                            type="button"
                            className={`telemetry-card ${activeTab === 'passes' ? 'selected' : ''}`}
                            onClick={() => {
                                setActiveTab('passes');
                                loadPasses(team?.teamId || team?.leaderPhone || team?.id);
                            }}
                        >
                            <div className="telemetry-icon"><FaQrcode /></div>
                            <div className="telemetry-info">
                                <span className="telemetry-label">DYNAMIC QR PASSES</span>
                                <strong>{passesCount} Ready to Download</strong>
                            </div>
                        </button>

                        <button
                            type="button"
                            className={`telemetry-card ${activeTab === 'ppt' ? 'selected' : ''}`}
                            onClick={() => setActiveTab('ppt')}
                        >
                            <div className="telemetry-icon"><FaFilePowerpoint /></div>
                            <div className="telemetry-info">
                                <span className="telemetry-label">PPT PRESENTATION</span>
                                <strong className={hasPptUploaded ? 'status-ok' : 'status-pending'}>
                                    {hasPptUploaded ? 'Submitted ✓' : 'Upload Pending'}
                                </strong>
                            </div>
                        </button>

                        <button
                            type="button"
                            className="telemetry-card"
                            onClick={() => setActiveTab('members')}
                        >
                            <div className="telemetry-icon"><FaLayerGroup /></div>
                            <div className="telemetry-info">
                                <span className="telemetry-label">TRACK / STATEMENT</span>
                                <strong>{team.problemStatement || team.event}</strong>
                            </div>
                        </button>
                    </div>
                </section>

                {/* 3D Command Navigation Dock */}
                <nav className="dash-command-dock" aria-label="Team Portal Sections">
                    <button
                        type="button"
                        className={`dock-tab-btn ${activeTab === 'members' ? 'active' : ''}`}
                        onClick={() => setActiveTab('members')}
                    >
                        <FaUsers />
                        <span>Team Roster &amp; Editing</span>
                    </button>
                    <button
                        type="button"
                        className={`dock-tab-btn ${activeTab === 'passes' ? 'active' : ''}`}
                        onClick={() => {
                            setActiveTab('passes');
                            loadPasses(team?.teamId || team?.leaderPhone || team?.id);
                        }}
                    >
                        <FaQrcode />
                        <span>Dynamic QR Passes</span>
                    </button>
                    <button
                        type="button"
                        className={`dock-tab-btn ${activeTab === 'ppt' ? 'active' : ''}`}
                        onClick={() => setActiveTab('ppt')}
                    >
                        <FaFilePowerpoint />
                        <span>Upload PPT</span>
                        {hasPptUploaded && <span className="tab-check-dot" />}
                    </button>
                    <button
                        type="button"
                        className={`dock-tab-btn ${activeTab === 'security' ? 'active' : ''}`}
                        onClick={() => setActiveTab('security')}
                    >
                        <FaLock />
                        <span>Security</span>
                    </button>
                </nav>

                {/* Main Content Area */}
                <main className="team-dash-content">
                    {saveSuccess && (
                        <div className="dash-alert success">
                            <FaCheckCircle /> <span>{saveSuccess}</span>
                        </div>
                    )}
                    {saveError && (
                        <div className="dash-alert error">
                            <FaExclamationTriangle /> <span>{saveError}</span>
                        </div>
                    )}

                    {/* TAB 1: TEAM ROSTER & MEMBER EDITING */}
                    {activeTab === 'members' && (
                        <form onSubmit={handleSaveUpdates} className="team-update-form">
                            {/* General Team Info */}
                            <div className="dash-3d-card">
                                <h3 className="section-title">General Squad Information</h3>
                                <div className="form-grid-2">
                                    <div className="form-group">
                                        <label>Team Name</label>
                                        <input
                                            type="text"
                                            value={teamName}
                                            onChange={(e) => setTeamName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>College / Institution</label>
                                        <input
                                            type="text"
                                            value={college}
                                            onChange={(e) => setCollege(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Problem Statement (Single-Use Rule) */}
                            {team.event && team.event.toLowerCase().includes('srijan') && (
                                <div className="dash-3d-card ps-card">
                                    <div className="ps-card-header">
                                        <div>
                                            <h3 className="section-title">Problem Statement Track</h3>
                                            <p className="ps-rule-text">
                                                <strong>Strict Rule:</strong> Changing problem statement is permitted <strong>ONLY ONCE</strong> per team before the deadline.
                                            </p>
                                        </div>
                                        <span className={`ps-quota-badge ${isPsLocked ? 'locked' : 'available'}`}>
                                            {isPsLocked ? '🔒 Change Quota Used (Locked)' : '✓ 1 Change Available'}
                                        </span>
                                    </div>

                                    <div className="ps-input-group">
                                        <select
                                            value={problemStatement}
                                            onChange={(e) => setProblemStatement(e.target.value)}
                                            disabled={isPsLocked || isDeadlinePassed}
                                            className={`ps-select ${isPsLocked ? 'disabled' : ''}`}
                                        >
                                            <option value="Student Innovation">Student Innovation (Open Innovation)</option>
                                            <option value="Problem Statement 1">Problem Statement 1 (Coming Soon)</option>
                                            <option value="Problem Statement 2">Problem Statement 2 (Coming Soon)</option>
                                        </select>

                                        {isPsLocked && (
                                            <div className="locked-explainer">
                                                🔒 Your team has already exercised its 1-time change quota to <strong>{problemStatement}</strong>.
                                            </div>
                                        )}
                                        {isDeadlinePassed && !isPsLocked && (
                                            <div className="locked-explainer deadline">
                                                ⏰ Problem statement editing window closed on {new Date(team.psDeadline).toLocaleDateString()}.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Team Leader Details */}
                            <div className="dash-3d-card">
                                <h3 className="section-title"><FaCrown /> Team Leader Details</h3>
                                <div className="form-grid-3">
                                    <div className="form-group">
                                        <label>Leader Name</label>
                                        <input
                                            type="text"
                                            value={leaderName}
                                            onChange={(e) => setLeaderName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Leader Mobile Number</label>
                                        <input
                                            type="tel"
                                            value={leaderPhone}
                                            onChange={(e) => setLeaderPhone(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Leader Email (Verified Anchor)</label>
                                        <input
                                            type="email"
                                            value={team.leaderEmail}
                                            disabled
                                            className="locked-email-input"
                                            title="Leader email cannot be changed as it is your verified team account"
                                        />
                                        <span className="email-lock-hint">🔒 Fixed registered address</span>
                                    </div>
                                </div>
                            </div>

                            {/* Team Members Editor */}
                            <div className="dash-3d-card">
                                <div className="members-section-header">
                                    <div>
                                        <h3 className="section-title"><FaUsers /> Team Members ({members.length} / 3 Additional)</h3>
                                        <p className="ps-rule-text">
                                            Add, edit, or swap team members and update their contact details. Dynamic QR passes update automatically after saving.
                                        </p>
                                    </div>
                                    {members.length < 3 && (
                                        <button type="button" className="add-member-btn" onClick={handleAddMember}>
                                            <FaPlus /> ADD TEAM MEMBER
                                        </button>
                                    )}
                                </div>

                                <div className="members-inputs-list">
                                    {members.length === 0 ? (
                                        <div className="no-members-box">
                                            No additional members registered yet. Click &ldquo;Add Team Member&rdquo; above to build your squad.
                                        </div>
                                    ) : (
                                        members.map((m, idx) => (
                                            <div key={idx} className="member-form-row">
                                                <div className="member-index-pill">MEMBER {idx + 2}</div>
                                                <div className="member-fields-grid">
                                                    <div className="form-group">
                                                        <label>Full Name</label>
                                                        <input
                                                            type="text"
                                                            placeholder="Full Name"
                                                            value={m.name || ''}
                                                            onChange={(e) => handleMemberChange(idx, 'name', e.target.value)}
                                                            required
                                                        />
                                                    </div>
                                                    <div className="form-group">
                                                        <label>Email Address</label>
                                                        <input
                                                            type="email"
                                                            placeholder="Email Address"
                                                            value={m.email || ''}
                                                            onChange={(e) => handleMemberChange(idx, 'email', e.target.value)}
                                                            required
                                                        />
                                                    </div>
                                                    <div className="form-group">
                                                        <label>Mobile Number</label>
                                                        <input
                                                            type="tel"
                                                            placeholder="10-digit Phone"
                                                            value={m.phone || ''}
                                                            onChange={(e) => handleMemberChange(idx, 'phone', e.target.value)}
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    className="remove-member-btn"
                                                    onClick={() => handleRemoveMember(idx)}
                                                    title="Remove this member"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* Save Bar */}
                            <div className="form-submit-bar">
                                <button type="submit" className="save-changes-3d-btn" disabled={loading}>
                                    <FaSave />
                                    <span>{loading ? 'SYNCING UPDATES...' : 'SAVE ALL TEAM CHANGES'}</span>
                                </button>
                                <span className="sync-notice">
                                    Updates sync instantly with the Admin Roster &amp; Dynamic QR Meal Passes.
                                </span>
                            </div>
                        </form>
                    )}

                    {/* TAB 2: DYNAMIC QR PASSES */}
                    {activeTab === 'passes' && (
                        <div className="passes-tab-wrapper">
                            <div className="dash-3d-card">
                                <div className="meal-hub-intro">
                                    <div>
                                        <h3 className="section-title"><FaUtensils /> Dynamic Team QR Meal Passes</h3>
                                        <p className="ps-rule-text">
                                            Every squad member receives an individual dynamic QR pass. Download high-resolution passes below and present them at the dining counter during meal slots.
                                        </p>
                                    </div>
                                    <div className="pass-hub-actions">
                                        <button
                                            type="button"
                                            className="refresh-pass-btn"
                                            onClick={() => loadPasses(team?.teamId || team?.leaderPhone || team?.id)}
                                            disabled={passesLoading}
                                        >
                                            <FaSyncAlt />
                                            <span>REFRESH</span>
                                        </button>
                                        <button
                                            type="button"
                                            className="download-all-3d-btn"
                                            onClick={downloadAllPasses}
                                            disabled={!passesData || passesLoading}
                                        >
                                            <FaDownload />
                                            <span>DOWNLOAD ALL PASSES</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="meal-timings-strip">
                                    <div className="time-pill">🌅 <strong>Breakfast:</strong> 08:00 AM – 09:30 AM</div>
                                    <div className="time-pill">🍛 <strong>Lunch:</strong> 11:00 AM – 02:00 PM</div>
                                    <div className="time-pill">🌙 <strong>Dinner:</strong> 07:00 PM – 09:30 PM</div>
                                </div>
                            </div>

                            {passesLoading ? (
                                <div className="passes-loading-state">
                                    <div className="loader-orbit" />
                                    <p>GENERATING DYNAMIC QR PASSES...</p>
                                </div>
                            ) : passesData && passesData.participants && passesData.participants.length > 0 ? (
                                <div className="passes-3d-grid">
                                    {passesData.participants.map((p, idx) => (
                                        <div key={p.participantId || idx} className="pass-3d-card">
                                            <span className="hud-corner tl" aria-hidden="true" />
                                            <span className="hud-corner br" aria-hidden="true" />

                                            <div className="pass-3d-header">
                                                <span className="pass-role-pill">{p.role}</span>
                                                <span className="pass-id-tag">{p.participantId}</span>
                                            </div>

                                            <div className="pass-participant-meta">
                                                <h3>{p.name}</h3>
                                                <p>{p.college || team.college || 'SSGMCE Shegaon'}</p>
                                            </div>

                                            <div className="pass-qr-holo-frame">
                                                <img src={p.qrCodeUrl} alt={`${p.name} Dynamic QR Pass`} className="pass-qr-img" />
                                                <span className="qr-holo-badge">DYNAMIC QR · NAVONMESH &apos;27</span>
                                            </div>

                                            <div className="today-meal-box">
                                                <span className="meal-box-label">TODAY&apos;S MEAL STATUS</span>
                                                <div className="meal-pill-row">
                                                    <span className={`meal-chip ${p.todayMeals?.breakfast ? 'claimed' : 'available'}`}>
                                                        {p.todayMeals?.breakfast ? <FaCheckCircle /> : '○'} Breakfast
                                                    </span>
                                                    <span className={`meal-chip ${p.todayMeals?.lunch ? 'claimed' : 'available'}`}>
                                                        {p.todayMeals?.lunch ? <FaCheckCircle /> : '○'} Lunch
                                                    </span>
                                                    <span className={`meal-chip ${p.todayMeals?.dinner ? 'claimed' : 'available'}`}>
                                                        {p.todayMeals?.dinner ? <FaCheckCircle /> : '○'} Dinner
                                                    </span>
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                className="download-single-pass-btn"
                                                onClick={() => downloadPassImage(p, passesData.team || team)}
                                            >
                                                <FaDownload />
                                                <span>DOWNLOAD PASS ({(p.name || 'MEMBER').split(' ')[0].toUpperCase()})</span>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="dash-3d-card empty-passes-box">
                                    <p>No QR passes loaded yet. Click below to generate your team&apos;s dynamic QR passes.</p>
                                    <button
                                        type="button"
                                        className="save-changes-3d-btn"
                                        onClick={() => loadPasses(team?.teamId || team?.leaderPhone || team?.id)}
                                    >
                                        <FaSyncAlt />
                                        <span>GENERATE QR PASSES</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* TAB 3: PPT SUBMISSION */}
                    {activeTab === 'ppt' && (
                        <div className="ppt-tab-wrapper">
                            <div className="dash-3d-card">
                                <div className="ppt-header-row">
                                    <div>
                                        <h3 className="section-title"><FaFilePowerpoint /> Official PPT Deck Submission</h3>
                                        <p className="ps-rule-text">
                                            Upload your team&apos;s presentation (<strong>.ppt</strong>, <strong>.pptx</strong>, or <strong>.pdf</strong>, max <strong>25 MB</strong>) for <strong>{team.event}</strong>. Files are synced directly to the official Navonmesh Google Drive vault. Re-uploading replaces your previous deck.
                                        </p>
                                    </div>
                                    <span className={`ppt-pill-status ${hasPptUploaded ? 'uploaded' : 'pending'}`}>
                                        {hasPptUploaded ? '✓ DECK SUBMITTED' : 'PENDING UPLOAD'}
                                    </span>
                                </div>

                                {pptMsg && (
                                    <div className="dash-alert success" style={{ marginTop: '16px' }}>
                                        <FaCheckCircle /> <span>{pptMsg}</span>
                                    </div>
                                )}
                                {pptErr && (
                                    <div className="dash-alert error" style={{ marginTop: '16px' }}>
                                        <FaExclamationTriangle /> <span>{pptErr}</span>
                                    </div>
                                )}

                                {team.pptSubmission?.viewUrl && (
                                    <div className="ppt-status-box">
                                        <div className="ppt-status-info">
                                            <span className="ppt-status-badge"><FaCheckCircle /> Officially Uploaded</span>
                                            <div className="ppt-file-name">{team.pptSubmission.fileName}</div>
                                            <div className="ppt-file-meta">
                                                {team.pptSubmission.fileSize
                                                    ? `${(team.pptSubmission.fileSize / (1024 * 1024)).toFixed(2)} MB • `
                                                    : ''}
                                                Uploaded {team.pptSubmission.uploadedAt
                                                    ? new Date(team.pptSubmission.uploadedAt).toLocaleString()
                                                    : 'recently'}
                                            </div>
                                        </div>
                                        <a
                                            href={team.pptSubmission.viewUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="ppt-drive-link-btn"
                                        >
                                            <FaExternalLinkAlt />
                                            <span>VIEW IN DRIVE</span>
                                        </a>
                                    </div>
                                )}

                                <form onSubmit={handlePptUpload} className="ppt-upload-form">
                                    <label
                                        className={`ppt-dropzone ${pptDragging ? 'dragging' : ''} ${pptFile ? 'has-file' : ''}`}
                                        onDragOver={(e) => {
                                            e.preventDefault();
                                            setPptDragging(true);
                                        }}
                                        onDragLeave={() => setPptDragging(false)}
                                        onDrop={handlePptDrop}
                                    >
                                        <div className="ppt-upload-orb">
                                            <FaCloudUploadAlt />
                                        </div>
                                        <span className="ppt-dropzone-title">
                                            {pptFile
                                                ? pptFile.name
                                                : hasPptUploaded
                                                    ? 'Drag & drop or click to replace your presentation deck'
                                                    : 'Drag & drop your .ppt, .pptx, or .pdf here — or click to browse'}
                                        </span>
                                        <span className="ppt-dropzone-sub">
                                            {pptFile
                                                ? `${(pptFile.size / (1024 * 1024)).toFixed(2)} MB ready to upload`
                                                : 'Supported formats: .PPT, .PPTX, .PDF  •  Max file size: 25 MB'}
                                        </span>
                                        <input
                                            type="file"
                                            accept=".ppt,.pptx,.pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/pdf"
                                            onChange={handlePptFileChange}
                                            style={{ display: 'none' }}
                                        />
                                    </label>

                                    <div className="ppt-submit-row">
                                        <button
                                            type="submit"
                                            className="save-changes-3d-btn"
                                            disabled={!pptFile || pptUploading}
                                        >
                                            <FaCloudUploadAlt />
                                            <span>
                                                {pptUploading
                                                    ? 'UPLOADING TO GOOGLE DRIVE...'
                                                    : hasPptUploaded
                                                        ? 'REPLACE PPT IN GOOGLE DRIVE'
                                                        : 'UPLOAD PPT TO GOOGLE DRIVE'}
                                            </span>
                                        </button>
                                        {pptFile && !pptUploading && (
                                            <button
                                                type="button"
                                                className="clear-file-btn"
                                                onClick={() => setPptFile(null)}
                                            >
                                                Clear Selection
                                            </button>
                                        )}
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: SECURITY */}
                    {activeTab === 'security' && (
                        <div className="security-tab-wrapper">
                            <div className="dash-3d-card">
                                <h3 className="section-title"><FaLock /> Update Team Password</h3>
                                <p className="ps-rule-text">
                                    Update the password for Team ID <strong>{team.teamId}</strong>. Share the updated password only with your squad members.
                                </p>

                                {passMsg && (
                                    <div className="dash-alert success" style={{ marginTop: '14px' }}>
                                        <FaCheckCircle /> <span>{passMsg}</span>
                                    </div>
                                )}
                                {passErr && (
                                    <div className="dash-alert error" style={{ marginTop: '14px' }}>
                                        <FaExclamationTriangle /> <span>{passErr}</span>
                                    </div>
                                )}

                                <form onSubmit={handleChangePassword} className="change-pass-form">
                                    <div className="form-group">
                                        <label>Current Password</label>
                                        <input
                                            type="password"
                                            placeholder="Enter current password"
                                            value={currentPassword}
                                            onChange={(e) => setCurrentPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>New Password (min 6 characters)</label>
                                        <input
                                            type="password"
                                            placeholder="Enter new password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="save-changes-3d-btn">
                                        <FaLock />
                                        <span>UPDATE PASSWORD</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}
                </main>
            </div>

            {/* Modal for saving pass to Android Gallery / Web Share / Direct Download */}
            <PassSaveModal
                isOpen={selectedPassModal.isOpen}
                onClose={() => setSelectedPassModal((prev) => ({ ...prev, isOpen: false }))}
                passDataUrl={selectedPassModal.passDataUrl}
                passFile={selectedPassModal.passFile}
                participantName={selectedPassModal.participantName}
                fileName={selectedPassModal.fileName}
            />
        </div>
    );
};

export default TeamDashboard;
