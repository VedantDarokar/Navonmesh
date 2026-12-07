import React, { useState, useEffect, useCallback } from 'react';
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
    FaCopy,
    FaCheck,
    FaEye,
    FaEyeSlash,
    FaClock,
    FaShieldAlt,
} from 'react-icons/fa';
import PassSaveModal from '../Components/PassSaveModal';
import navonmeshLogo from '../assets/navonmesh_official_logo.png';
import { getApiUrl } from '../utils/apiConfig';
import authStorage from '../utils/authStorage';
import { savePassImage } from '../utils/passSaver';
import '../Styles/team_dashboard.css';

const DEFAULT_PS_OPTIONS = [
    { value: 'Student Innovation', label: 'Student Innovation (Open Innovation)' },
    { value: 'Problem Statement 1', label: 'Problem Statement 1 (Coming Soon)' },
    { value: 'Problem Statement 2', label: 'Problem Statement 2 (Coming Soon)' },
];

const TeamDashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [team, setTeam] = useState(null);
    const [activeTab, setActiveTab] = useState('members'); // 'members' | 'passes' | 'ppt' | 'security'
    const [loading, setLoading] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState('');
    const [saveError, setSaveError] = useState('');
    const [copiedId, setCopiedId] = useState(false);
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
    const [showCurrentPass, setShowCurrentPass] = useState(false);
    const [showNewPass, setShowNewPass] = useState(false);
    const [passUpdating, setPassUpdating] = useState(false);
    const [passMsg, setPassMsg] = useState('');
    const [passErr, setPassErr] = useState('');

    // PPT Submission state
    const [pptFile, setPptFile] = useState(null);
    const [pptDragging, setPptDragging] = useState(false);
    const [pptUploading, setPptUploading] = useState(false);
    const [pptMsg, setPptMsg] = useState('');
    const [pptErr, setPptErr] = useState('');

    const API_URL = getApiUrl();

    const hydrateTeamState = useCallback((teamObj) => {
        if (!teamObj) return;
        setTeam(teamObj);
        setTeamName(teamObj.teamName || '');
        setCollege(teamObj.college || '');
        setLeaderName(teamObj.leaderName || '');
        setLeaderPhone(teamObj.leaderPhone || '');
        setProblemStatement(teamObj.problemStatement || '');
        setMembers(Array.isArray(teamObj.members) ? teamObj.members : []);
    }, []);

    const loadPasses = useCallback(async (identifier, teamOverride = null) => {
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
    }, [API_URL, team]);

    const loadTeamProfile = useCallback(async (id) => {
        try {
            const res = await fetch(`${API_URL}/api/team/profile/${id}`);
            const data = await res.json();
            if (res.ok && data.success) {
                hydrateTeamState(data.team);
                authStorage.setTeamSession({
                    teamToken: localStorage.getItem('teamToken') || sessionStorage.getItem('teamToken'),
                    teamData: data.team,
                    teamId: data.team.teamId,
                });
                loadPasses(data.team.teamId || data.team.leaderPhone, data.team);
            }
        } catch (e) {
            console.error('Failed to reload team profile:', e);
        }
    }, [API_URL, hydrateTeamState, loadPasses]);

    useEffect(() => {
        const teamSession = authStorage.getTeamSession();
        if (!teamSession?.teamData) {
            navigate('/team-login');
            return;
        }
        // Hydrate immediately from cached session for instant render, then sync fresh data
        hydrateTeamState(teamSession.teamData);
        const targetId = teamSession.teamData.id || teamSession.teamData._id || teamSession.teamId;
        if (targetId) {
            loadTeamProfile(targetId);
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const handleCopyTeamId = () => {
        if (!team?.teamId) return;
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(team.teamId).catch(() => {});
        }
        setCopiedId(true);
        setTimeout(() => setCopiedId(false), 1800);
    };

    const downloadPassImage = (participant, currentTeam) => {
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 860;
        const ctx = canvas.getContext('2d');

        // Clean 2D Warm Obsidian Background
        ctx.fillStyle = '#0e1118';
        ctx.fillRect(0, 0, 640, 860);

        // Clean Gold Border Frame
        ctx.strokeStyle = 'rgba(229, 179, 98, 0.5)';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, 600, 820);

        // Header Band
        ctx.fillStyle = '#171c27';
        ctx.fillRect(21, 21, 598, 132);

        // Accent Divider Line
        ctx.fillStyle = '#e5b362';
        ctx.fillRect(21, 152, 598, 3);

        // Title
        ctx.fillStyle = '#f4f5f7';
        ctx.font = 'bold 30px "Space Grotesk", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText("NAVONMESH '27", 320, 74);

        ctx.font = 'bold 13px Arial, sans-serif';
        ctx.fillStyle = '#e5b362';
        ctx.fillText('OFFICIAL DYNAMIC QR PASS  •  SSGMCE SHEGAON', 320, 112);

        // Participant Name
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 28px Arial, sans-serif';
        ctx.fillText(participant.name || 'Participant', 320, 216);

        // Role & Team
        ctx.font = 'bold 17px Arial, sans-serif';
        ctx.fillStyle = '#e5b362';
        ctx.fillText(`${participant.role || 'Member'}  •  Team: ${currentTeam?.teamName || team?.teamName || ''}`, 320, 252);

        // College
        ctx.font = '14px Arial, sans-serif';
        ctx.fillStyle = '#9ca3b5';
        ctx.fillText(participant.college || team?.college || 'SSGMCE Shegaon', 320, 284);

        // QR Code
        const img = new Image();
        img.onload = async () => {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.roundRect(170, 318, 300, 300, 16);
            ctx.fill();

            ctx.strokeStyle = '#e5b362';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(170, 318, 300, 300, 16);
            ctx.stroke();

            ctx.drawImage(img, 188, 336, 264, 264);

            // Participant ID Pill
            ctx.fillStyle = 'rgba(229, 179, 98, 0.14)';
            ctx.beginPath();
            ctx.roundRect(190, 644, 260, 42, 21);
            ctx.fill();
            ctx.strokeStyle = 'rgba(229, 179, 98, 0.55)';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.fillStyle = '#f0c67f';
            ctx.font = 'bold 18px monospace';
            ctx.fillText(participant.participantId || 'NAV27-PASS', 320, 671);

            // Meal rules
            ctx.fillStyle = '#cbd2e0';
            ctx.font = '13px Arial, sans-serif';
            ctx.fillText('Valid for 1 scan per meal slot (Breakfast · Lunch · Dinner)', 320, 730);
            ctx.fillStyle = '#e5b362';
            ctx.fillText('Breakfast: 8:00–9:30 AM  |  Lunch: 11:00 AM–2:00 PM  |  Dinner: 7:00–9:30 PM', 320, 758);

            ctx.fillStyle = '#7e8699';
            ctx.font = '12px monospace';
            ctx.fillText(`TEAM ID: ${currentTeam?.teamId || team?.teamId || 'NAV27'}  •  ${currentTeam?.event || team?.event || 'NAVONMESH'}`, 320, 806);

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
            setSaveError('Maximum 4 members per team (1 Leader + 3 Members) allowed.');
            return;
        }
        setSaveError('');
        setMembers([...members, { name: '', email: '', phone: '', college: college || '' }]);
    };

    const handleRemoveMember = (index) => {
        if (window.confirm('Are you sure you want to remove this member from your team?')) {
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
                setSaveSuccess(data.message || 'Team details updated successfully!');
                loadTeamProfile(team.id || team._id || team.teamId);
                loadPasses(team.teamId || team.leaderPhone || team.id);
            } else {
                setSaveError(data.error || 'Failed to update team details.');
            }
        } catch {
            setSaveError('Network error saving updates. Please try again.');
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
            setPassErr('Please enter both your current password and a new password.');
            return;
        }

        if (newPassword.length < 6) {
            setPassErr('New password must be at least 6 characters long.');
            return;
        }

        setPassUpdating(true);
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
        } catch {
            setPassErr('Network error updating password. Please try again.');
        } finally {
            setPassUpdating(false);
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

    const switchTab = (tab) => {
        setActiveTab(tab);
        if (tab === 'passes' && !passesData && !passesLoading && team) {
            loadPasses(team.teamId || team.leaderPhone || team.id, team);
        }
    };

    if (!team) {
        return (
            <div className="td-shell td-shell--loading">
                <div className="td-loader-box">
                    <div className="td-spinner" />
                    <p>Loading your Team Dashboard...</p>
                </div>
            </div>
        );
    }

    const isPsLocked = (team.psChangeCount || 0) >= 1;
    const isDeadlinePassed = team.psDeadline && new Date() > new Date(team.psDeadline);
    const totalSquadMembers = members.length + 1;
    const passesCount = passesData?.participants?.length || totalSquadMembers;
    const hasPptUploaded = Boolean(team.pptSubmission?.viewUrl);
    const hasCustomPs =
        Boolean(problemStatement) &&
        !DEFAULT_PS_OPTIONS.some((opt) => opt.value === problemStatement);

    const navItems = [
        {
            id: 'members',
            label: 'Team & Roster',
            icon: <FaUsers />,
            badge: `${totalSquadMembers}/4`,
        },
        {
            id: 'passes',
            label: 'QR Meal Passes',
            icon: <FaQrcode />,
            badge: String(passesCount),
        },
        {
            id: 'ppt',
            label: 'PPT Submission',
            icon: <FaFilePowerpoint />,
            badge: hasPptUploaded ? 'Done' : 'Pending',
            badgeTone: hasPptUploaded ? 'success' : 'warn',
        },
        {
            id: 'security',
            label: 'Security',
            icon: <FaLock />,
        },
    ];

    return (
        <div className="td-shell">
            {/* Mobile Top Header (shown below 900px) */}
            <header className="td-mobile-header">
                <button
                    type="button"
                    className="td-icon-pill"
                    onClick={() => navigate('/')}
                    aria-label="Back to Website"
                >
                    <FaArrowLeft />
                    <span>Home</span>
                </button>

                <Link to="/" className="td-mobile-brand">
                    <img src={navonmeshLogo} alt="Navonmesh '27" />
                </Link>

                <button
                    type="button"
                    className="td-icon-pill td-icon-pill--danger"
                    onClick={handleLogout}
                    aria-label="Sign Out"
                >
                    <FaSignOutAlt />
                    <span>Sign Out</span>
                </button>
            </header>

            <div className="td-layout">
                {/* Clean 2D Left Sidebar (Desktop) */}
                <aside className="td-sidebar">
                    <div className="td-sidebar-top">
                        <Link to="/" className="td-sidebar-brand">
                            <img src={navonmeshLogo} alt="Navonmesh '27" className="td-sidebar-logo" />
                            <span className="td-portal-tag">Team Portal</span>
                        </Link>

                        {/* Compact Team Identity Card */}
                        <div className="td-team-card">
                            <div className="td-team-card-top">
                                <button
                                    type="button"
                                    className="td-id-copy-btn"
                                    onClick={handleCopyTeamId}
                                    title="Copy Team ID"
                                >
                                    <span>{team.teamId || 'SQUAD'}</span>
                                    {copiedId ? <FaCheck className="td-copy-ok" /> : <FaCopy />}
                                </button>
                                {team.paymentVerified && (
                                    <span className="td-verified-chip">
                                        <FaCheckCircle /> Verified
                                    </span>
                                )}
                            </div>
                            <h2 className="td-team-card-name">{team.teamName}</h2>
                            <p className="td-team-card-event">
                                {team.event} · {team.edition || '2027'}
                            </p>
                            {(team.groupNo || team.tableNo) && (
                                <div className="td-seat-row">
                                    {team.groupNo && <span>Group {team.groupNo}</span>}
                                    {team.tableNo && <span>Table {team.tableNo}</span>}
                                </div>
                            )}
                        </div>

                        {/* Sidebar Navigation */}
                        <nav className="td-sidebar-nav" aria-label="Dashboard Sections">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={`td-nav-item ${activeTab === item.id ? 'active' : ''}`}
                                    onClick={() => switchTab(item.id)}
                                >
                                    <span className="td-nav-item-left">
                                        <span className="td-nav-icon">{item.icon}</span>
                                        <span>{item.label}</span>
                                    </span>
                                    {item.badge && (
                                        <span
                                            className={`td-nav-badge ${
                                                item.badgeTone ? `td-nav-badge--${item.badgeTone}` : ''
                                            }`}
                                        >
                                            {item.badge}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="td-sidebar-footer">
                        <button
                            type="button"
                            className="td-footer-btn"
                            onClick={() => navigate('/')}
                        >
                            <FaArrowLeft />
                            <span>Back to Website</span>
                        </button>
                        <button
                            type="button"
                            className="td-footer-btn td-footer-btn--danger"
                            onClick={handleLogout}
                        >
                            <FaSignOutAlt />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </aside>

                {/* Main 2D Workspace */}
                <div className="td-main">
                    <div className="td-container">
                        {/* Welcome Header */}
                        <section className={`td-header-card ${justLoggedIn ? 'td-fade-in' : ''}`}>
                            <div className="td-header-row">
                                <div className="td-header-info">
                                    <div className="td-header-badges">
                                        <button
                                            type="button"
                                            className="td-id-pill"
                                            onClick={handleCopyTeamId}
                                            title="Click to copy Team ID"
                                        >
                                            <span>{team.teamId || 'SQUAD'}</span>
                                            {copiedId ? <FaCheck /> : <FaCopy />}
                                        </button>
                                        <span className="td-event-pill">
                                            {team.event} · Navonmesh {team.edition || '2027'}
                                        </span>
                                        {team.paymentVerified && (
                                            <span className="td-verified-pill">
                                                <FaCheckCircle /> Verified
                                            </span>
                                        )}
                                    </div>

                                    <h1 className="td-welcome-title">
                                        Welcome, <span>{team.teamName}</span>
                                    </h1>

                                    <div className="td-meta-list">
                                        <span>
                                            <FaCrown /> Leader: <strong>{team.leaderName}</strong>
                                        </span>
                                        <span>
                                            <FaUniversity /> {team.college || 'SSGMCE Shegaon'}
                                        </span>
                                        {team.tableNo && (
                                            <span>
                                                <FaShieldAlt /> Table {team.tableNo}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="td-quick-actions">
                                    <button
                                        type="button"
                                        className="td-btn td-btn--primary"
                                        onClick={() => {
                                            setActiveTab('passes');
                                            loadPasses(team.teamId || team.leaderPhone || team.id, team);
                                        }}
                                    >
                                        <FaQrcode />
                                        <span>QR Meal Passes</span>
                                    </button>
                                    <button
                                        type="button"
                                        className="td-btn td-btn--secondary"
                                        onClick={() => setActiveTab('ppt')}
                                    >
                                        <FaFilePowerpoint />
                                        <span>{hasPptUploaded ? 'View / Replace PPT' : 'Upload PPT'}</span>
                                    </button>
                                </div>
                            </div>

                            {/* 4-Column Quick Overview Strip */}
                            <div className="td-stats-grid">
                                <button
                                    type="button"
                                    className={`td-stat-card ${activeTab === 'members' ? 'selected' : ''}`}
                                    onClick={() => switchTab('members')}
                                >
                                    <div className="td-stat-icon"><FaUsers /></div>
                                    <div className="td-stat-body">
                                        <span className="td-stat-label">Team Roster</span>
                                        <strong className="td-stat-val">{totalSquadMembers} / 4 Members</strong>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    className={`td-stat-card ${activeTab === 'passes' ? 'selected' : ''}`}
                                    onClick={() => {
                                        setActiveTab('passes');
                                        loadPasses(team.teamId || team.leaderPhone || team.id, team);
                                    }}
                                >
                                    <div className="td-stat-icon"><FaQrcode /></div>
                                    <div className="td-stat-body">
                                        <span className="td-stat-label">QR Meal Passes</span>
                                        <strong className="td-stat-val">{passesCount} Ready</strong>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    className={`td-stat-card ${activeTab === 'ppt' ? 'selected' : ''}`}
                                    onClick={() => switchTab('ppt')}
                                >
                                    <div className={`td-stat-icon ${hasPptUploaded ? 'td-stat-icon--success' : ''}`}>
                                        <FaFilePowerpoint />
                                    </div>
                                    <div className="td-stat-body">
                                        <span className="td-stat-label">PPT Deck</span>
                                        <strong className={`td-stat-val ${hasPptUploaded ? 'is-ok' : 'is-warn'}`}>
                                            {hasPptUploaded ? 'Submitted' : 'Upload Pending'}
                                        </strong>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    className="td-stat-card"
                                    onClick={() => switchTab('members')}
                                >
                                    <div className="td-stat-icon"><FaLayerGroup /></div>
                                    <div className="td-stat-body">
                                        <span className="td-stat-label">Track / Event</span>
                                        <strong className="td-stat-val">{team.problemStatement || team.event}</strong>
                                    </div>
                                </button>
                            </div>
                        </section>

                        {/* Mobile Horizontal Tab Bar (visible <= 900px) */}
                        <nav className="td-mobile-tabs" aria-label="Dashboard Sections">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={`td-mobile-tab ${activeTab === item.id ? 'active' : ''}`}
                                    onClick={() => switchTab(item.id)}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                </button>
                            ))}
                        </nav>

                        {/* TAB 1: TEAM & ROSTER */}
                        {activeTab === 'members' && (
                            <form onSubmit={handleSaveUpdates} className="td-stack">
                                {saveSuccess && (
                                    <div className="td-alert td-alert--success">
                                        <FaCheckCircle />
                                        <span>{saveSuccess}</span>
                                    </div>
                                )}
                                {saveError && (
                                    <div className="td-alert td-alert--error">
                                        <FaExclamationTriangle />
                                        <span>{saveError}</span>
                                    </div>
                                )}

                                {/* General Team Information */}
                                <section className="td-card">
                                    <div className="td-card-head">
                                        <div>
                                            <h3 className="td-card-title">General Team Information</h3>
                                            <p className="td-card-sub">
                                                Update your official team name and institution details.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="td-grid-2">
                                        <div className="td-field">
                                            <label htmlFor="td-team-name">Team Name</label>
                                            <input
                                                id="td-team-name"
                                                type="text"
                                                value={teamName}
                                                onChange={(e) => setTeamName(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="td-field">
                                            <label htmlFor="td-college">College / Institution</label>
                                            <input
                                                id="td-college"
                                                type="text"
                                                value={college}
                                                onChange={(e) => setCollege(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                </section>

                                {/* Problem Statement Track (Srijan Hackathon) */}
                                {team.event && team.event.toLowerCase().includes('srijan') && (
                                    <section className="td-card">
                                        <div className="td-card-head">
                                            <div>
                                                <h3 className="td-card-title">Problem Statement Track</h3>
                                                <p className="td-card-sub">
                                                    Changing your problem statement is allowed <strong>only once</strong> per team before the deadline.
                                                </p>
                                            </div>
                                            <span className={`td-pill ${isPsLocked ? 'td-pill--warn' : 'td-pill--success'}`}>
                                                {isPsLocked ? 'Change Used (Locked)' : '1 Change Available'}
                                            </span>
                                        </div>

                                        <div className="td-field">
                                            <label htmlFor="td-ps-select">Selected Track</label>
                                            <select
                                                id="td-ps-select"
                                                value={problemStatement}
                                                onChange={(e) => setProblemStatement(e.target.value)}
                                                disabled={isPsLocked || isDeadlinePassed}
                                                className={isPsLocked || isDeadlinePassed ? 'is-disabled' : ''}
                                            >
                                                {hasCustomPs && (
                                                    <option value={problemStatement}>{problemStatement}</option>
                                                )}
                                                {DEFAULT_PS_OPTIONS.map((opt) => (
                                                    <option key={opt.value} value={opt.value}>
                                                        {opt.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {isPsLocked && (
                                            <div className="td-notice td-notice--warn">
                                                <FaLock />
                                                <span>
                                                    Your team has already used its 1-time change quota. Locked track:{' '}
                                                    <strong>{problemStatement}</strong>.
                                                </span>
                                            </div>
                                        )}
                                        {isDeadlinePassed && !isPsLocked && (
                                            <div className="td-notice td-notice--error">
                                                <FaClock />
                                                <span>
                                                    Problem statement editing window closed on{' '}
                                                    {new Date(team.psDeadline).toLocaleDateString()}.
                                                </span>
                                            </div>
                                        )}
                                    </section>
                                )}

                                {/* Team Leader Details */}
                                <section className="td-card">
                                    <div className="td-card-head">
                                        <div>
                                            <h3 className="td-card-title">
                                                <FaCrown className="td-title-icon" /> Team Leader Details
                                            </h3>
                                            <p className="td-card-sub">
                                                Primary contact for event notifications and official credentials.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="td-grid-3">
                                        <div className="td-field">
                                            <label htmlFor="td-leader-name">Leader Name</label>
                                            <input
                                                id="td-leader-name"
                                                type="text"
                                                value={leaderName}
                                                onChange={(e) => setLeaderName(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="td-field">
                                            <label htmlFor="td-leader-phone">Mobile Number</label>
                                            <input
                                                id="td-leader-phone"
                                                type="tel"
                                                value={leaderPhone}
                                                onChange={(e) => setLeaderPhone(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="td-field">
                                            <label htmlFor="td-leader-email">Leader Email (Fixed)</label>
                                            <input
                                                id="td-leader-email"
                                                type="email"
                                                value={team.leaderEmail || ''}
                                                disabled
                                                className="is-disabled"
                                                title="Leader email cannot be changed as it is your verified account"
                                            />
                                            <span className="td-helper">
                                                Verified account email cannot be changed.
                                            </span>
                                        </div>
                                    </div>
                                </section>

                                {/* Team Members Editor */}
                                <section className="td-card">
                                    <div className="td-card-head">
                                        <div>
                                            <h3 className="td-card-title">
                                                <FaUsers className="td-title-icon" /> Team Members ({members.length} / 3 Additional)
                                            </h3>
                                            <p className="td-card-sub">
                                                Add, edit, or replace team members. Dynamic QR passes update automatically when you save.
                                            </p>
                                        </div>
                                        {members.length < 3 && (
                                            <button
                                                type="button"
                                                className="td-btn td-btn--soft"
                                                onClick={handleAddMember}
                                            >
                                                <FaPlus />
                                                <span>Add Member</span>
                                            </button>
                                        )}
                                    </div>

                                    {members.length === 0 ? (
                                        <div className="td-empty-box">
                                            <p>No additional members added yet. Click &ldquo;Add Member&rdquo; above to add up to 3 teammates.</p>
                                        </div>
                                    ) : (
                                        <div className="td-members-list">
                                            {members.map((m, idx) => (
                                                <div key={idx} className="td-member-card">
                                                    <div className="td-member-top">
                                                        <span className="td-member-badge">Member {idx + 2}</span>
                                                        <button
                                                            type="button"
                                                            className="td-remove-btn"
                                                            onClick={() => handleRemoveMember(idx)}
                                                            title="Remove member"
                                                        >
                                                            <FaTrash />
                                                            <span>Remove</span>
                                                        </button>
                                                    </div>

                                                    <div className="td-grid-3">
                                                        <div className="td-field">
                                                            <label>Full Name</label>
                                                            <input
                                                                type="text"
                                                                placeholder="Full Name"
                                                                value={m.name || ''}
                                                                onChange={(e) => handleMemberChange(idx, 'name', e.target.value)}
                                                                required
                                                            />
                                                        </div>
                                                        <div className="td-field">
                                                            <label>Email Address</label>
                                                            <input
                                                                type="email"
                                                                placeholder="email@example.com"
                                                                value={m.email || ''}
                                                                onChange={(e) => handleMemberChange(idx, 'email', e.target.value)}
                                                                required
                                                            />
                                                        </div>
                                                        <div className="td-field">
                                                            <label>Mobile Number</label>
                                                            <input
                                                                type="tel"
                                                                placeholder="10-digit phone"
                                                                value={m.phone || ''}
                                                                onChange={(e) => handleMemberChange(idx, 'phone', e.target.value)}
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </section>

                                {/* Save Footer Bar */}
                                <div className="td-save-bar">
                                    <button
                                        type="submit"
                                        className="td-btn td-btn--primary td-btn--lg"
                                        disabled={loading}
                                    >
                                        <FaSave />
                                        <span>{loading ? 'Saving Changes...' : 'Save Team Changes'}</span>
                                    </button>
                                    <span className="td-save-hint">
                                        Updates sync immediately with the Admin Roster and QR Meal Passes.
                                    </span>
                                </div>
                            </form>
                        )}

                        {/* TAB 2: DYNAMIC QR MEAL PASSES */}
                        {activeTab === 'passes' && (
                            <div className="td-stack">
                                <section className="td-card">
                                    <div className="td-card-head">
                                        <div>
                                            <h3 className="td-card-title">
                                                <FaUtensils className="td-title-icon" /> Dynamic QR Meal Passes
                                            </h3>
                                            <p className="td-card-sub">
                                                Each team member has an individual QR pass. Save high-resolution passes to your phone and show them at the dining counter.
                                            </p>
                                        </div>

                                        <div className="td-action-group">
                                            <button
                                                type="button"
                                                className="td-btn td-btn--secondary"
                                                onClick={() => loadPasses(team.teamId || team.leaderPhone || team.id, team)}
                                                disabled={passesLoading}
                                            >
                                                <FaSyncAlt className={passesLoading ? 'td-spin' : ''} />
                                                <span>Refresh</span>
                                            </button>
                                            <button
                                                type="button"
                                                className="td-btn td-btn--success"
                                                onClick={downloadAllPasses}
                                                disabled={!passesData?.participants?.length || passesLoading}
                                            >
                                                <FaDownload />
                                                <span>Download All</span>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="td-meal-times">
                                        <div className="td-time-chip">
                                            <span className="td-time-dot td-time-dot--gold" />
                                            <strong>Breakfast:</strong> 08:00 AM – 09:30 AM
                                        </div>
                                        <div className="td-time-chip">
                                            <span className="td-time-dot td-time-dot--emerald" />
                                            <strong>Lunch:</strong> 11:00 AM – 02:00 PM
                                        </div>
                                        <div className="td-time-chip">
                                            <span className="td-time-dot td-time-dot--blue" />
                                            <strong>Dinner:</strong> 07:00 PM – 09:30 PM
                                        </div>
                                    </div>
                                </section>

                                {passesLoading ? (
                                    <div className="td-card td-center-state">
                                        <div className="td-spinner" />
                                        <p>Loading your team&apos;s QR passes...</p>
                                    </div>
                                ) : passesData?.participants?.length > 0 ? (
                                    <div className="td-passes-grid">
                                        {passesData.participants.map((p, idx) => (
                                            <article key={p.participantId || idx} className="td-pass-card">
                                                <div className="td-pass-top">
                                                    <span className="td-role-badge">{p.role || 'Member'}</span>
                                                    <span className="td-pass-code">{p.participantId}</span>
                                                </div>

                                                <div className="td-pass-person">
                                                    <h4>{p.name}</h4>
                                                    <p>{p.college || team.college || 'SSGMCE Shegaon'}</p>
                                                </div>

                                                <div className="td-qr-box">
                                                    <img
                                                        src={p.qrCodeUrl}
                                                        alt={`${p.name} Dynamic QR Pass`}
                                                        className="td-qr-img"
                                                    />
                                                </div>

                                                <div className="td-meal-status">
                                                    <span className="td-meal-status-label">Today&apos;s Meal Status</span>
                                                    <div className="td-meal-pills">
                                                        <span className={`td-meal-chip ${p.todayMeals?.breakfast ? 'claimed' : ''}`}>
                                                            {p.todayMeals?.breakfast ? <FaCheckCircle /> : '○'} Breakfast
                                                        </span>
                                                        <span className={`td-meal-chip ${p.todayMeals?.lunch ? 'claimed' : ''}`}>
                                                            {p.todayMeals?.lunch ? <FaCheckCircle /> : '○'} Lunch
                                                        </span>
                                                        <span className={`td-meal-chip ${p.todayMeals?.dinner ? 'claimed' : ''}`}>
                                                            {p.todayMeals?.dinner ? <FaCheckCircle /> : '○'} Dinner
                                                        </span>
                                                    </div>
                                                </div>

                                                <button
                                                    type="button"
                                                    className="td-btn td-btn--primary td-btn--full"
                                                    onClick={() => downloadPassImage(p, passesData.team || team)}
                                                >
                                                    <FaDownload />
                                                    <span>Download Pass ({(p.name || 'Member').split(' ')[0]})</span>
                                                </button>
                                            </article>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="td-card td-center-state">
                                        <p>No QR passes loaded yet. Click below to fetch your team&apos;s dynamic QR passes.</p>
                                        <button
                                            type="button"
                                            className="td-btn td-btn--primary"
                                            onClick={() => loadPasses(team.teamId || team.leaderPhone || team.id, team)}
                                        >
                                            <FaSyncAlt />
                                            <span>Generate QR Passes</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 3: PPT SUBMISSION */}
                        {activeTab === 'ppt' && (
                            <div className="td-narrow-col">
                                <section className="td-card">
                                    <div className="td-card-head">
                                        <div>
                                            <h3 className="td-card-title">
                                                <FaFilePowerpoint className="td-title-icon" /> Official PPT Submission
                                            </h3>
                                            <p className="td-card-sub">
                                                Upload your presentation (<strong>.ppt</strong>, <strong>.pptx</strong>, or <strong>.pdf</strong>, max <strong>25 MB</strong>) for <strong>{team.event}</strong>. Uploading a new file replaces your previous submission.
                                            </p>
                                        </div>
                                        <span className={`td-pill ${hasPptUploaded ? 'td-pill--success' : 'td-pill--warn'}`}>
                                            {hasPptUploaded ? 'Submitted' : 'Pending Upload'}
                                        </span>
                                    </div>

                                    {pptMsg && (
                                        <div className="td-alert td-alert--success">
                                            <FaCheckCircle />
                                            <span>{pptMsg}</span>
                                        </div>
                                    )}
                                    {pptErr && (
                                        <div className="td-alert td-alert--error">
                                            <FaExclamationTriangle />
                                            <span>{pptErr}</span>
                                        </div>
                                    )}

                                    {team.pptSubmission?.viewUrl && (
                                        <div className="td-ppt-current">
                                            <div className="td-ppt-current-info">
                                                <span className="td-ppt-tag">
                                                    <FaCheckCircle /> Uploaded to Google Drive
                                                </span>
                                                <div className="td-ppt-filename">{team.pptSubmission.fileName}</div>
                                                <div className="td-ppt-meta">
                                                    {team.pptSubmission.fileSize
                                                        ? `${(team.pptSubmission.fileSize / (1024 * 1024)).toFixed(2)} MB · `
                                                        : ''}
                                                    Uploaded{' '}
                                                    {team.pptSubmission.uploadedAt
                                                        ? new Date(team.pptSubmission.uploadedAt).toLocaleString()
                                                        : 'recently'}
                                                </div>
                                            </div>
                                            <a
                                                href={team.pptSubmission.viewUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="td-btn td-btn--success"
                                            >
                                                <FaExternalLinkAlt />
                                                <span>View in Drive</span>
                                            </a>
                                        </div>
                                    )}

                                    <form onSubmit={handlePptUpload} className="td-ppt-form">
                                        <label
                                            className={`td-dropzone ${pptDragging ? 'is-dragging' : ''} ${pptFile ? 'has-file' : ''}`}
                                            onDragOver={(e) => {
                                                e.preventDefault();
                                                setPptDragging(true);
                                            }}
                                            onDragLeave={() => setPptDragging(false)}
                                            onDrop={handlePptDrop}
                                        >
                                            <div className="td-dropzone-icon">
                                                <FaCloudUploadAlt />
                                            </div>
                                            <span className="td-dropzone-title">
                                                {pptFile
                                                    ? pptFile.name
                                                    : hasPptUploaded
                                                        ? 'Drag & drop or click to replace your presentation'
                                                        : 'Drag & drop your .ppt, .pptx, or .pdf here — or click to browse'}
                                            </span>
                                            <span className="td-dropzone-sub">
                                                {pptFile
                                                    ? `${(pptFile.size / (1024 * 1024)).toFixed(2)} MB selected and ready to upload`
                                                    : 'Accepted formats: .PPT, .PPTX, .PDF · Max file size: 25 MB'}
                                            </span>
                                            <input
                                                type="file"
                                                accept=".ppt,.pptx,.pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/pdf"
                                                onChange={handlePptFileChange}
                                                style={{ display: 'none' }}
                                            />
                                        </label>

                                        <div className="td-action-group">
                                            <button
                                                type="submit"
                                                className="td-btn td-btn--primary td-btn--lg"
                                                disabled={!pptFile || pptUploading}
                                            >
                                                <FaCloudUploadAlt />
                                                <span>
                                                    {pptUploading
                                                        ? 'Uploading to Google Drive...'
                                                        : hasPptUploaded
                                                            ? 'Replace Presentation'
                                                            : 'Upload Presentation'}
                                                </span>
                                            </button>

                                            {pptFile && !pptUploading && (
                                                <button
                                                    type="button"
                                                    className="td-btn td-btn--secondary"
                                                    onClick={() => setPptFile(null)}
                                                >
                                                    Clear Selection
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </section>
                            </div>
                        )}

                        {/* TAB 4: SECURITY */}
                        {activeTab === 'security' && (
                            <div className="td-narrow-col td-narrow-col--sm">
                                <section className="td-card">
                                    <div className="td-card-head">
                                        <div>
                                            <h3 className="td-card-title">
                                                <FaLock className="td-title-icon" /> Change Team Password
                                            </h3>
                                            <p className="td-card-sub">
                                                Update the sign-in password for Team ID <strong>{team.teamId}</strong>. Share it only with your teammates.
                                            </p>
                                        </div>
                                    </div>

                                    {passMsg && (
                                        <div className="td-alert td-alert--success">
                                            <FaCheckCircle />
                                            <span>{passMsg}</span>
                                        </div>
                                    )}
                                    {passErr && (
                                        <div className="td-alert td-alert--error">
                                            <FaExclamationTriangle />
                                            <span>{passErr}</span>
                                        </div>
                                    )}

                                    <form onSubmit={handleChangePassword} className="td-security-form">
                                        <div className="td-field">
                                            <label htmlFor="td-curr-pass">Current Password</label>
                                            <div className="td-pass-wrap">
                                                <input
                                                    id="td-curr-pass"
                                                    type={showCurrentPass ? 'text' : 'password'}
                                                    placeholder="Enter current password"
                                                    value={currentPassword}
                                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    className="td-eye-btn"
                                                    onClick={() => setShowCurrentPass((prev) => !prev)}
                                                    aria-label={showCurrentPass ? 'Hide current password' : 'Show current password'}
                                                >
                                                    {showCurrentPass ? <FaEyeSlash /> : <FaEye />}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="td-field">
                                            <label htmlFor="td-new-pass">New Password</label>
                                            <div className="td-pass-wrap">
                                                <input
                                                    id="td-new-pass"
                                                    type={showNewPass ? 'text' : 'password'}
                                                    placeholder="At least 6 characters"
                                                    value={newPassword}
                                                    onChange={(e) => setNewPassword(e.target.value)}
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    className="td-eye-btn"
                                                    onClick={() => setShowNewPass((prev) => !prev)}
                                                    aria-label={showNewPass ? 'Hide new password' : 'Show new password'}
                                                >
                                                    {showNewPass ? <FaEyeSlash /> : <FaEye />}
                                                </button>
                                            </div>
                                            <span className="td-helper">Minimum 6 characters recommended.</span>
                                        </div>

                                        <button
                                            type="submit"
                                            className="td-btn td-btn--primary td-btn--lg"
                                            disabled={passUpdating}
                                        >
                                            <FaLock />
                                            <span>{passUpdating ? 'Updating Password...' : 'Update Password'}</span>
                                        </button>
                                    </form>
                                </section>
                            </div>
                        )}
                    </div>
                </div>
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
