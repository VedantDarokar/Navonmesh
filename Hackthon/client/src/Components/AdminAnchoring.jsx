import React, { useState, useEffect, useRef } from 'react';
import '../Styles/anchoring.css';
import { 
    FaMicrophone, FaPlay, FaPause, FaStop, FaRedo, 
    FaVolumeUp, FaTrash, FaCopy, FaCheck, FaBell,
    FaMagic, FaHistory, FaSlidersH, FaUserTie, FaUser, FaClock, FaBolt
} from 'react-icons/fa';

// Automated Hindi Devanagari to Phonetic Hinglish Transliteration Engine
// Enables English Indian voices (Microsoft Heera, Ravi, Neerja) to fluently speak Devanagari text!
const devanagariToHinglish = (str) => {
    if (!str) return '';
    const map = {
        'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ऋ':'ri',
        'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'ng','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'ny',
        'ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n','त':'t','थ':'th','द':'d','ध':'dh','न':'n',
        'प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh',
        'ष':'sh','स':'s','ह':'h','ड़':'d','ढ़':'dh','ज़':'z','फ़':'f',
        'ा':'aa','ि':'i','ी':'ee','ु':'u','ू':'oo','े':'e','ै':'ai','ो':'o','ौ':'au','ं':'n','ँ':'n','ः':'h','्':''
    };
    let res = '';
    const consonants = 'कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहड़ढ़ज़फ़';
    const matras = 'ािीुूेैोौ्';
    for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        const next = str[i+1];
        if (map[ch] !== undefined) {
            res += map[ch];
            if (consonants.includes(ch) && !matras.includes(next) && next !== ' ' && next !== undefined && next !== '।' && next !== '!' && next !== '?') {
                res += 'a';
            }
        } else {
            res += (ch === '।' ? '.' : ch);
        }
    }
    return res;
};

// Recommended Automated Event Templates
const TEMPLATE_CATEGORIES = [
    { id: 'all', label: '🔥 All Presets', classKey: 'cat-all' },
    { id: 'hackathon', label: '🚀 Hackathon & Rounds', classKey: 'cat-hackathon' },
    { id: 'food', label: '🍽️ Food & Meals', classKey: 'cat-food' },
    { id: 'auditorium', label: '🎤 Stage & Auditorium', classKey: 'cat-auditorium' },
    { id: 'judging', label: '⚖️ Judging & Mentors', classKey: 'cat-judging' },
    { id: 'hindi', label: '🇮🇳 Hindi / Hinglish', classKey: 'cat-hindi' },
    { id: 'discipline', label: '🛡️ Floor & Discipline', classKey: 'cat-discipline' }
];

const PRESET_TEMPLATES = [
    // Hackathon & Rounds
    {
        category: 'hackathon',
        tag: 'ROUND 1 DEADLINE',
        text: 'Attention all teams! Exactly 30 minutes remaining for Round 1 code submission. Please push your latest commits to GitHub and prepare your deployment links.'
    },
    {
        category: 'hackathon',
        tag: 'ROUND 2 COMMENCEMENT',
        text: 'Attention participants! Round 2 has officially commenced. All team members must report to their respective tables and begin architecture prototyping.'
    },
    {
        category: 'hackathon',
        tag: 'FINAL COUNTDOWN',
        text: 'Final 10 minutes warning! Stop all coding in 10 minutes. Any commits after the deadline will not be considered by the evaluation committee.'
    },
    {
        category: 'hackathon',
        tag: 'WELCOME ANNOUNCEMENT',
        text: 'A very warm welcome to all teams and participants at Navonmesh! Please locate your designated team desk and confirm your team presence with your floor coordinator.'
    },

    // Food & Meals
    {
        category: 'food',
        tag: 'LUNCH IN MESS',
        text: 'Attention all participants and coordinators! Delicious lunch is now being served in the college mess. Please carry your digital meal passes on your phone.'
    },
    {
        category: 'food',
        tag: 'EVENING SNACKS',
        text: 'Hot tea, coffee, and evening snacks are now available at the refreshment counter. Team members are requested to proceed in batches to avoid crowding.'
    },
    {
        category: 'food',
        tag: 'MIDNIGHT COFFEE',
        text: 'Midnight fuel alert! Hot coffee and energy snacks are being served in the central corridor. Keep your code running and spirits high!'
    },
    {
        category: 'food',
        tag: 'DINNER SERVICE',
        text: 'Dinner counters are now active. Dining hall will remain open until 10:30 PM. All teams are requested to complete their dinner within the allocated window.'
    },

    // Stage & Auditorium
    {
        category: 'auditorium',
        tag: 'KEYNOTE SESSION',
        text: 'All participants, mentors, and faculty members, please assemble in the Main Auditorium immediately for the keynote address by our distinguished guest.'
    },
    {
        category: 'auditorium',
        tag: 'INAUGURAL CEREMONY',
        text: 'Attention please! The grand Inauguration Ceremony of Navonmesh will begin in 10 minutes. Please take your seats in the auditorium.'
    },
    {
        category: 'auditorium',
        tag: 'VALEDICTORY & PRIZES',
        text: 'The Valedictory Ceremony and Prize Distribution is about to begin in the Central Auditorium. All registered teams must be seated.'
    },

    // Judging & Mentors
    {
        category: 'judging',
        tag: 'MENTORING ROUND',
        text: 'Industry mentors are now circulating across the venue. Please keep your system architectures and problem statement notes ready for review.'
    },
    {
        category: 'judging',
        tag: 'JURY EVALUATION',
        text: 'Attention teams! The honorable jury is beginning evaluation rounds now. At least two members of each team must remain stationed at your team desk.'
    },
    {
        category: 'judging',
        tag: 'TOP 10 ANNOUNCEMENT',
        text: 'The shortlisted finalists for the Grand Stage Presentation round have been announced. Shortlisted team leaders please report to the stage wing immediately.'
    },

    // Hindi & Hinglish
    {
        category: 'hindi',
        tag: 'भोजन सूचना (देवनागरी)',
        text: 'सभी प्रतिभागियों का ध्यान आकर्षित किया जाता है। भोजन की व्यवस्था मेस में कर दी गई है। कृपया अपने डिजिटल पास के साथ भोजन कक्ष में पधारें।'
    },
    {
        category: 'hindi',
        tag: 'भोजन सूचना (HINGLISH)',
        text: 'Dhyan dein sabhi participants! Bhojan ki vyavastha mess mein kar di gayi hai. Kripya apne digital pass ke saath mess mein padhaarein.'
    },
    {
        category: 'hindi',
        tag: 'राउंड समाप्ति (देवनागरी)',
        text: 'ध्यान दें सभी टीम्स! इस राउंड के लिए केवल 15 मिनट शेष हैं। कृपया अपनी फ़ाइल्स और प्रेजेंटेशन सबमिट करना सुनिश्चित करें।'
    },
    {
        category: 'hindi',
        tag: 'राउंड समाप्ति (HINGLISH)',
        text: 'Dhyan dein sabhi teams! Is round ke liye keval 15 minute shesh hain. Kripya apni files aur presentation submit karna sunishchit karein.'
    },
    {
        category: 'hindi',
        tag: 'ऑडिटोरियम बुलावा (देवनागरी)',
        text: 'सभी साथी और प्रतिभागी, कृपया मुख्य सभागार में 5 मिनट के भीतर एकत्रित हों। कार्यक्रम प्रारंभ होने जा रहा है।'
    },
    {
        category: 'hindi',
        tag: 'ऑडिटोरियम बुलावा (HINGLISH)',
        text: 'Sabhi saathi aur participants, kripya mukhya auditorium mein 5 minute ke bheetar ekatrit hon. Program shuru hone ja raha hai.'
    },

    // Discipline & Floor
    {
        category: 'discipline',
        tag: 'ID CARDS MANDATORY',
        text: 'Friendly reminder: All participants must wear their Navonmesh official ID passes and lanyard at all times across the campus.'
    },
    {
        category: 'discipline',
        tag: 'COORDINATORS ASSEMBLE',
        text: 'Emergency announcement for all student coordinators: Please assemble at the Command Desk near the entrance for a brief sync.'
    },
    {
        category: 'discipline',
        tag: 'CLEANLINESS NOTICE',
        text: 'Please help us keep the hackathon arena clean. Kindly dispose of cups, water bottles, and wrappers in the designated trash bins.'
    }
];

const QUICK_SHOTS = [
    { label: '🚀 Round 1 Deadline (30m)', text: 'Attention all teams! Exactly 30 minutes remaining for Round 1 code submission. Please push your latest commits to GitHub and prepare your deployment links.' },
    { label: '🍽️ Lunch in Mess', text: 'Attention all participants and coordinators! Delicious lunch is now being served in the college mess. Please carry your digital meal passes on your phone.' },
    { label: '🎤 Auditorium Keynote', text: 'All participants, mentors, and faculty members, please assemble in the Main Auditorium immediately for the keynote address by our distinguished guest.' },
    { label: '⚖️ Jury Round', text: 'Attention teams! The honorable jury is beginning evaluation rounds now. At least two members of each team must remain stationed at your team desk.' },
    { label: '🇮🇳 भोजन सूचना (हिंदी)', text: 'सभी प्रतिभागियों का ध्यान आकर्षित किया जाता है। भोजन की व्यवस्था मेस में कर दी गई है। कृपया अपने डिजिटल पास के साथ भोजन कक्ष में पधारें।' },
    { label: '🇮🇳 Lunch Notice (Hinglish)', text: 'Dhyan dein sabhi participants! Bhojan ki vyavastha mess mein kar di gayi hai. Kripya apne digital pass ke saath mess mein padhaarein.' }
];

const AdminAnchoring = () => {
    // Text State
    const [text, setText] = useState('');
    const [copied, setCopied] = useState(false);

    // Audio Engine State
    const [voices, setVoices] = useState([]);
    const [selectedVoice, setSelectedVoice] = useState(null);
    const [persona, setPersona] = useState('indian-female');
    const [rate, setRate] = useState(0.95);
    const [pitch, setPitch] = useState(1.0);
    const [volume, setVolume] = useState(1.0);
    const [enableChime, setEnableChime] = useState(true);
    const [chimeType, setChimeType] = useState('airport-ding');
    const [repeatCount, setRepeatCount] = useState(1);

    // Live Player HUD State
    const [playerStatus, setPlayerStatus] = useState('idle');
    const [progress, setProgress] = useState(0);
    const [currentWordIndex, setCurrentWordIndex] = useState(-1);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [estimatedDuration, setEstimatedDuration] = useState(0);
    const [currentRepetition, setCurrentRepetition] = useState(1);

    // Recommendations & History
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [history, setHistory] = useState(() => {
        try {
            return JSON.parse(sessionStorage.getItem('navonmesh_anchoring_history') || '[]');
        } catch (e) {
            return [];
        }
    });

    const synthRef = useRef(window.speechSynthesis || null);
    const utteranceRef = useRef(null);
    const timerIntervalRef = useRef(null);
    const wordsArray = text.trim() ? text.trim().split(/\s+/) : [];

    // Initialize & Detect Voices
    useEffect(() => {
        const loadVoices = () => {
            if (!synthRef.current) return;
            const availableVoices = synthRef.current.getVoices();
            if (availableVoices.length > 0) {
                setVoices(availableVoices);
                selectBestIndianVoice(availableVoices, persona);
            }
        };

        loadVoices();
        if (synthRef.current && synthRef.current.onvoiceschanged !== undefined) {
            synthRef.current.onvoiceschanged = loadVoices;
        }

        return () => {
            if (synthRef.current) synthRef.current.cancel();
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        };
    }, []);

    // Estimate Announcement Duration
    useEffect(() => {
        const wordCount = wordsArray.length;
        const wordsPerSecond = (130 / 60) * rate;
        const estSec = wordCount > 0 ? Math.ceil(wordCount / wordsPerSecond) : 0;
        setEstimatedDuration(estSec);
    }, [text, rate]);

    // Save history
    const saveToHistory = (broadcastText, voiceName) => {
        if (!broadcastText.trim()) return;
        const newEntry = {
            id: Date.now(),
            text: broadcastText.trim(),
            voice: voiceName || 'Standard',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        };
        const updated = [newEntry, ...history.filter(h => h.text !== broadcastText.trim())].slice(0, 15);
        setHistory(updated);
        try {
            sessionStorage.setItem('navonmesh_anchoring_history', JSON.stringify(updated));
        } catch (e) {}
    };

    // Smooth Reverb Impulse Generator (creates natural room decay)
    const createReverbImpulse = (ctx, duration = 1.5, decay = 2.5) => {
        const sampleRate = ctx.sampleRate;
        const length = sampleRate * duration;
        const impulse = ctx.createBuffer(2, length, sampleRate);
        for (let channel = 0; channel < 2; channel++) {
            const data = impulse.getChannelData(channel);
            for (let i = 0; i < length; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
            }
        }
        return impulse;
    };

    // Smooth bell tone helper with natural attack/decay envelope
    const playBellTone = (ctx, dest, freq, startTime, duration, vol = 0.3, type = 'sine') => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);
        // Smooth attack (fade in) then natural exponential decay (fade out)
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(vol, startTime + 0.03);
        gain.gain.setValueAtTime(vol, startTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(startTime);
        osc.stop(startTime + duration);
    };

    // Multi-Bell Chime Engine with 6 Distinct Sound Profiles
    const CHIME_TYPES = [
        { id: 'airport-ding', label: '✈️ Airport Ding-Dong', desc: 'Classic two-tone airport PA chime' },
        { id: 'station-bell', label: '🚉 Railway Station Bell', desc: 'Indian railway platform bell sequence' },
        { id: 'temple-bell', label: '🛕 Temple Bell (Ghanta)', desc: 'Deep resonant brass temple bell' },
        { id: 'school-bell', label: '🔔 Classic School Bell', desc: 'Bright ringing school bell' },
        { id: 'soft-gong', label: '🎵 Soft Gong', desc: 'Gentle warm gong with long sustain' },
        { id: 'triple-chime', label: '🎶 Triple Chime', desc: 'Elegant three-note ascending chime' }
    ];

    const playVenueChime = (overrideType = null) => {
        const type = overrideType || chimeType;
        return new Promise((resolve) => {
            try {
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (!AudioContextClass) return resolve();

                const ctx = new AudioContextClass();
                const now = ctx.currentTime;

                // Create smooth reverb convolver for natural room ambience
                const convolver = ctx.createConvolver();
                const reverbGain = ctx.createGain();
                reverbGain.gain.setValueAtTime(0.15, now);
                convolver.buffer = createReverbImpulse(ctx, 1.8, 3.0);
                convolver.connect(reverbGain);
                reverbGain.connect(ctx.destination);

                // Dry/wet mixer — dry signal goes direct + wet through reverb
                const dryGain = ctx.createGain();
                dryGain.gain.setValueAtTime(0.85, now);
                dryGain.connect(ctx.destination);
                dryGain.connect(convolver);

                let totalDuration = 1200; // default ms

                if (type === 'airport-ding') {
                    // Classic two-tone airport PA: Ding (high) → Dong (low)
                    playBellTone(ctx, dryGain, 830.6, now, 0.7, 0.28, 'sine');        // E5 high ding
                    playBellTone(ctx, dryGain, 1661.2, now, 0.45, 0.08, 'sine');      // harmonic shimmer
                    playBellTone(ctx, dryGain, 622.25, now + 0.45, 0.85, 0.32, 'sine'); // Eb5 low dong
                    playBellTone(ctx, dryGain, 1244.5, now + 0.45, 0.5, 0.07, 'sine');  // harmonic
                    totalDuration = 1500;
                }
                else if (type === 'station-bell') {
                    // Indian railway station rapid bell ring (ting-ting-ting-ting)
                    const bellFreqs = [1200, 1180, 1200, 1180, 1200];
                    bellFreqs.forEach((freq, i) => {
                        const t = now + i * 0.18;
                        playBellTone(ctx, dryGain, freq, t, 0.25, 0.22, 'sine');
                        playBellTone(ctx, dryGain, freq * 2.76, t, 0.15, 0.06, 'sine'); // metallic overtone
                    });
                    totalDuration = 1400;
                }
                else if (type === 'temple-bell') {
                    // Deep resonant brass temple bell (Ghanta) with rich harmonics
                    playBellTone(ctx, dryGain, 180, now, 2.5, 0.35, 'sine');          // deep fundamental
                    playBellTone(ctx, dryGain, 360, now + 0.01, 2.0, 0.18, 'sine');   // 2nd harmonic
                    playBellTone(ctx, dryGain, 540, now + 0.02, 1.5, 0.10, 'triangle'); // 3rd harmonic
                    playBellTone(ctx, dryGain, 900, now + 0.03, 1.0, 0.05, 'sine');   // 5th harmonic shimmer
                    // Sub-bass rumble
                    playBellTone(ctx, dryGain, 90, now, 2.8, 0.12, 'sine');
                    totalDuration = 2800;
                }
                else if (type === 'school-bell') {
                    // Bright ringing school bell — rapid oscillating strike
                    const strikes = [0, 0.12, 0.24, 0.36, 0.48, 0.60];
                    strikes.forEach((offset) => {
                        playBellTone(ctx, dryGain, 1050, now + offset, 0.2, 0.2, 'sine');
                        playBellTone(ctx, dryGain, 2100, now + offset, 0.12, 0.06, 'sine'); // overtone
                    });
                    // Sustained ring-out
                    playBellTone(ctx, dryGain, 1050, now + 0.72, 1.2, 0.15, 'sine');
                    totalDuration = 2000;
                }
                else if (type === 'soft-gong') {
                    // Warm gentle gong with long sustain and shimmering overtones
                    playBellTone(ctx, dryGain, 130, now, 3.5, 0.3, 'sine');           // deep gong fundamental
                    playBellTone(ctx, dryGain, 260, now + 0.05, 3.0, 0.15, 'sine');   // octave
                    playBellTone(ctx, dryGain, 390, now + 0.08, 2.2, 0.08, 'triangle'); // 3rd
                    playBellTone(ctx, dryGain, 520, now + 0.1, 1.8, 0.04, 'sine');    // shimmer
                    // Warm sub-bass bloom
                    playBellTone(ctx, dryGain, 65, now + 0.02, 3.8, 0.1, 'sine');
                    totalDuration = 3200;
                }
                else if (type === 'triple-chime') {
                    // Elegant three-note ascending Westminster-style chime
                    // Note 1: E5
                    playBellTone(ctx, dryGain, 659.25, now, 0.8, 0.28, 'sine');
                    playBellTone(ctx, dryGain, 1318.5, now, 0.5, 0.07, 'sine');
                    // Note 2: G#5 (after pause)
                    playBellTone(ctx, dryGain, 830.6, now + 0.55, 0.8, 0.28, 'sine');
                    playBellTone(ctx, dryGain, 1661.2, now + 0.55, 0.5, 0.07, 'sine');
                    // Note 3: B5 (after pause)
                    playBellTone(ctx, dryGain, 987.77, now + 1.1, 1.2, 0.32, 'sine');
                    playBellTone(ctx, dryGain, 1975.5, now + 1.1, 0.7, 0.08, 'sine');
                    totalDuration = 2600;
                }

                setTimeout(() => {
                    ctx.close().catch(() => {});
                    resolve();
                }, totalDuration);
            } catch (err) {
                console.warn('AudioContext chime error:', err);
                resolve();
            }
        });
    };

    // Voice Selection Intelligence (prioritizing Hindi and Indian English)
    const selectBestIndianVoice = (voiceList, targetPersona) => {
        if (!voiceList || voiceList.length === 0) return;

        const indianVoices = voiceList.filter(v => 
            v.lang.includes('en-IN') || 
            v.lang.includes('hi-IN') || 
            v.lang.toLowerCase().startsWith('hi') ||
            v.name.toLowerCase().includes('india') ||
            v.name.toLowerCase().includes('hindi') ||
            v.name.toLowerCase().includes('neerja') ||
            v.name.toLowerCase().includes('prabhat') ||
            v.name.toLowerCase().includes('heera') ||
            v.name.toLowerCase().includes('ravi')
        );

        let chosen = null;

        if (targetPersona === 'indian-female') {
            chosen = indianVoices.find(v => 
                v.name.toLowerCase().includes('female') || 
                v.name.toLowerCase().includes('neerja') || 
                v.name.toLowerCase().includes('heera') ||
                v.name.toLowerCase().includes('swara')
            ) || indianVoices[0] || voiceList.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('female'));
            setPitch(1.15);
            setRate(0.95);
        } else if (targetPersona === 'indian-male') {
            chosen = indianVoices.find(v => 
                v.name.toLowerCase().includes('male') || 
                v.name.toLowerCase().includes('prabhat') || 
                v.name.toLowerCase().includes('ravi') ||
                v.name.toLowerCase().includes('madhav')
            ) || indianVoices[0] || voiceList.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('male'));
            setPitch(0.9);
            setRate(0.92);
        } else if (targetPersona === 'hindi-female') {
            chosen = voiceList.find(v => (v.lang.toLowerCase().includes('hi') || v.name.toLowerCase().includes('hindi')) && (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('kalpana') || v.name.toLowerCase().includes('swara'))) 
                || voiceList.find(v => v.lang.toLowerCase().includes('hi') || v.name.toLowerCase().includes('hindi')) 
                || indianVoices.find(v => v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('heera') || v.name.toLowerCase().includes('neerja'))
                || indianVoices[0];
            setPitch(1.05);
            setRate(0.93);
        } else if (targetPersona === 'hindi-male') {
            chosen = voiceList.find(v => (v.lang.toLowerCase().includes('hi') || v.name.toLowerCase().includes('hindi')) && (v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('hemant') || v.name.toLowerCase().includes('madhav'))) 
                || voiceList.find(v => v.lang.toLowerCase().includes('hi') || v.name.toLowerCase().includes('hindi')) 
                || indianVoices.find(v => v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('prabhat') || v.name.toLowerCase().includes('ravi'))
                || indianVoices[0];
            setPitch(0.92);
            setRate(0.92);
        }

        if (!chosen) chosen = voiceList[0];
        setSelectedVoice(chosen);
    };

    const handlePersonaChange = (newPersona) => {
        setPersona(newPersona);
        if (newPersona !== 'custom') {
            selectBestIndianVoice(voices, newPersona);
        }
    };

    // Live Broadcast Trigger with Dual Hindi Engine (Native Hindi + Transliterated Fallback)
    const handleBroadcast = async (customSpeechText = null, loopIndex = 1) => {
        const announcementContent = (customSpeechText || text).trim();
        if (!announcementContent) {
            alert('Please enter or select an announcement to broadcast.');
            return;
        }

        if (!synthRef.current) {
            alert('Speech synthesis is not supported on this browser.');
            return;
        }

        synthRef.current.cancel();
        if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

        setPlayerStatus('broadcasting');
        setProgress(0);
        setElapsedTime(0);
        setCurrentRepetition(loopIndex);

        if (enableChime && loopIndex === 1) {
            await playVenueChime();
        }

        // Check if announcement contains Devanagari Hindi characters
        const isDevanagari = /[\u0900-\u097F]/.test(announcementContent);

        let effectiveVoice = selectedVoice;
        let speechText = announcementContent;

        if (isDevanagari) {
            // Check if selected voice supports native Hindi
            const isSelectedVoiceHindi = selectedVoice && (
                selectedVoice.lang.toLowerCase().startsWith('hi') || 
                selectedVoice.name.toLowerCase().includes('hindi') ||
                selectedVoice.name.toLowerCase().includes('swara') ||
                selectedVoice.name.toLowerCase().includes('kalpana')
            );

            if (isSelectedVoiceHindi) {
                effectiveVoice = selectedVoice;
            } else {
                // Try to find if any installed voice supports Hindi natively
                const systemHindiVoice = voices.find(v => 
                    v.lang.toLowerCase().startsWith('hi') || 
                    v.name.toLowerCase().includes('hindi') ||
                    v.name.toLowerCase().includes('swara') ||
                    v.name.toLowerCase().includes('madhav') ||
                    v.name.toLowerCase().includes('kalpana') ||
                    v.name.toLowerCase().includes('hemant')
                );

                if (systemHindiVoice) {
                    effectiveVoice = systemHindiVoice;
                } else {
                    // System has no native Hindi voice installed (common on Windows English edition)
                    // Transliterate to phonetic Hinglish so Indian English voice (Heera/Ravi) speaks it clearly!
                    speechText = devanagariToHinglish(announcementContent);
                }
            }
        }

        const utterance = new SpeechSynthesisUtterance(speechText);
        if (effectiveVoice) utterance.voice = effectiveVoice;

        // Set proper language tag
        const isUsingNativeHindiVoice = effectiveVoice && (
            effectiveVoice.lang.toLowerCase().startsWith('hi') || 
            effectiveVoice.name.toLowerCase().includes('hindi')
        );
        utterance.lang = isDevanagari && isUsingNativeHindiVoice ? 'hi-IN' : (effectiveVoice?.lang || 'en-IN');
        utterance.rate = rate;
        utterance.pitch = pitch;
        utterance.volume = volume;

        utterance.onboundary = (event) => {
            if (event.name === 'word') {
                const charIndex = event.charIndex;
                const totalChars = speechText.length;
                const pct = Math.min(100, Math.round((charIndex / totalChars) * 100));
                setProgress(pct);

                const textUpToChar = announcementContent.slice(0, charIndex);
                const wordIdx = textUpToChar.trim().split(/\s+/).length - 1;
                setCurrentWordIndex(wordIdx);
            }
        };

        const startTime = Date.now();
        timerIntervalRef.current = setInterval(() => {
            setElapsedTime(Math.round((Date.now() - startTime) / 1000));
        }, 500);

        utterance.onend = () => {
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
            setProgress(100);

            if (loopIndex < repeatCount) {
                setTimeout(() => {
                    handleBroadcast(announcementContent, loopIndex + 1);
                }, 2200);
            } else {
                setPlayerStatus('idle');
                setCurrentWordIndex(-1);
                saveToHistory(announcementContent, effectiveVoice?.name);
            }
        };

        utterance.onerror = (e) => {
            console.error('Speech synthesis error:', e);
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
            setPlayerStatus('idle');
        };

        utteranceRef.current = utterance;
        synthRef.current.speak(utterance);
    };

    const handlePause = () => {
        if (synthRef.current && playerStatus === 'broadcasting') {
            synthRef.current.pause();
            setPlayerStatus('paused');
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        }
    };

    const handleResume = () => {
        if (synthRef.current && playerStatus === 'paused') {
            synthRef.current.resume();
            setPlayerStatus('broadcasting');
        }
    };

    const handleStop = () => {
        if (synthRef.current) synthRef.current.cancel();
        if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        setPlayerStatus('idle');
        setProgress(0);
        setCurrentWordIndex(-1);
    };

    const handleTestVoice = () => {
        handleBroadcast("Navonmesh Public Address System test. Microphones and venue speakers are operational.");
    };

    const handleApplyTemplate = (tplText) => {
        setText(tplText);
    };

    const handleCopy = () => {
        if (!text) return;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const effectiveTotal = Math.max(estimatedDuration, elapsedTime);
    const remainingSeconds = Math.max(0, effectiveTotal - elapsedTime);

    const filteredTemplates = selectedCategory === 'all' 
        ? PRESET_TEMPLATES 
        : PRESET_TEMPLATES.filter(t => t.category === selectedCategory);

    return (
        <div className="anchoring-container">
            {/* Header / Aurora Command Banner */}
            <div className="anchoring-header">
                <div className="anchoring-title-wrap">
                    <div className="anchoring-mic-icon-box">
                        <FaMicrophone />
                    </div>
                    <div>
                        <h2>
                            LIVE ANCHORING & P.A. CONSOLE
                            <span className="anchoring-tag">VENUE SOUND READY</span>
                        </h2>
                        <p className="anchoring-subtitle">
                            Direct Public Address Broadcast to Venue Speakers • Dual Hindi & Indian Speech Engine • Instant Milestones
                        </p>
                    </div>
                </div>

                <div className="anchoring-status-badge">
                    <div className={`status-dot ${playerStatus}`} />
                    <span>
                        {playerStatus === 'broadcasting' ? `LIVE (${currentRepetition}/${repeatCount})` : 
                         playerStatus === 'paused' ? 'PAUSED' : 'STANDBY'}
                    </span>
                    <div className={`sound-equalizer ${playerStatus === 'broadcasting' ? 'active' : ''}`}>
                        <div className="equalizer-bar" />
                        <div className="equalizer-bar" />
                        <div className="equalizer-bar" />
                        <div className="equalizer-bar" />
                        <div className="equalizer-bar" />
                        <div className="equalizer-bar" />
                        <div className="equalizer-bar" />
                    </div>
                </div>
            </div>

            {/* Main Interactive Grid */}
            <div className="anchoring-grid">
                {/* Left Column: Broadcast Deck & Textarea */}
                <div className="broadcast-card">
                    <div className="card-title-row">
                        <h3 className="card-title">
                            <FaMicrophone /> ANNOUNCEMENT TRANSMITTER
                        </h3>
                        <div className="text-meta-counters">
                            <span>Words: <strong>{wordsArray.length}</strong></span>
                            <span>Chars: <strong>{text.length}</strong></span>
                            <span>Est: <strong>~{formatTime(estimatedDuration)}</strong></span>
                        </div>
                    </div>

                    {/* Quick 1-Click Trigger Strip */}
                    <div className="quick-trigger-strip">
                        <span style={{ fontSize: '0.68rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <FaBolt style={{ color: '#f59e0b' }} /> Quick:
                        </span>
                        {QUICK_SHOTS.map((qs, i) => (
                            <button
                                key={i}
                                className="quick-trigger-chip"
                                onClick={() => setText(qs.text)}
                                title="Click to fill editor"
                            >
                                {qs.label}
                            </button>
                        ))}
                    </div>

                    {/* Textarea Box */}
                    <div className="announcement-textarea-wrap">
                        <textarea
                            className="announcement-textarea"
                            placeholder="Type or paste the announcement in English, Hindi (देवनागरी), or Hinglish to broadcast live over venue speakers..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                        <div className="textarea-footer-actions">
                            <button className="pill-action-btn" onClick={handleCopy} title="Copy Announcement">
                                {copied ? <FaCheck style={{ color: '#10b981' }} /> : <FaCopy />} {copied ? 'Copied' : 'Copy'}
                            </button>
                            <button className="pill-action-btn" onClick={() => setText('')} title="Clear Text">
                                <FaTrash /> Clear
                            </button>
                        </div>
                    </div>

                    {/* Studio Rack Audio Player HUD */}
                    <div className="audio-player-hud">
                        <div className="player-hud-top">
                            <span className="hud-track-title" title={selectedVoice?.name || ''}>
                                <FaVolumeUp style={{ color: '#ec4899', flexShrink: 0 }} /> 
                                {selectedVoice ? selectedVoice.name : 'Default Voice'}
                            </span>

                            {/* LED VU Audio Level Meter */}
                            <div className={`led-vu-meter ${playerStatus === 'broadcasting' ? 'active' : ''}`} title="Live Audio Output Meter">
                                <span className="led-segment green" />
                                <span className="led-segment green" />
                                <span className="led-segment green" />
                                <span className="led-segment green" />
                                <span className="led-segment yellow" />
                                <span className="led-segment yellow" />
                                <span className="led-segment orange" />
                                <span className="led-segment red" />
                            </div>
                            
                            {/* Rich Time Dashboard: Elapsed + Total + Remaining */}
                            <div className="hud-time-cluster">
                                <span className="badge-elapsed">{formatTime(elapsedTime)}</span>
                                <span className="badge-divider">/</span>
                                <span className="badge-total">{formatTime(effectiveTotal)}</span>
                                <span className="badge-remaining" title="Time remaining until finish">
                                    <FaClock style={{ fontSize: '0.62rem', marginRight: '3px' }} />
                                    -{formatTime(remainingSeconds)} rem
                                </span>
                                <span className="badge-percentage">{progress}%</span>
                            </div>
                        </div>

                        {/* Multi-Color Progress Bar Track */}
                        <div className="hud-progress-track">
                            <div className="hud-progress-fill" style={{ width: `${progress}%` }} />
                        </div>

                        {/* Subtitle Word Stream (Fixed Height) */}
                        <div className={`spoken-word-tracker ${playerStatus !== 'broadcasting' ? 'idle' : ''}`}>
                            {playerStatus === 'broadcasting' && wordsArray.length > 0 ? (
                                wordsArray.map((word, idx) => (
                                    <span 
                                        key={idx} 
                                        className={idx === currentWordIndex ? 'word-highlight' : ''}
                                    >
                                        {word}
                                    </span>
                                ))
                            ) : (
                                <span>🎙️ Live spoken words will highlight here with glowing subtitle tracking</span>
                            )}
                        </div>

                        {/* Player Buttons */}
                        <div className="player-controls-row">
                            <button
                                className="btn-broadcast-main"
                                onClick={() => handleBroadcast()}
                                disabled={!text.trim() || playerStatus === 'broadcasting'}
                            >
                                <FaPlay /> BROADCAST LIVE
                            </button>

                            {playerStatus === 'broadcasting' ? (
                                <button className="btn-player-action pause" onClick={handlePause}>
                                    <FaPause /> PAUSE
                                </button>
                            ) : playerStatus === 'paused' ? (
                                <button className="btn-player-action resume" onClick={handleResume}>
                                    <FaPlay /> RESUME
                                </button>
                            ) : null}

                            <button
                                className="btn-player-action stop"
                                onClick={handleStop}
                                disabled={playerStatus === 'idle'}
                            >
                                <FaStop /> STOP
                            </button>

                            <button
                                className="btn-player-action test"
                                onClick={handleTestVoice}
                                title="Run a quick 3-second audio check over venue speakers"
                            >
                                🧪 TEST MIC
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Voice & Sound Console */}
                <div className="voice-config-card">
                    <h3 className="card-title">
                        <FaSlidersH /> VOICE & ACOUSTIC TUNING
                    </h3>

                    {/* Quick Voice Personas with Unique Individual Colors */}
                    <div>
                        <div className="voice-select-label" style={{ marginBottom: '6px' }}>
                            <span>SELECT VOICE PERSONA</span>
                        </div>
                        <div className="voice-persona-tabs">
                            <button
                                className={`persona-btn persona-female ${persona === 'indian-female' ? 'active' : ''}`}
                                onClick={() => handlePersonaChange('indian-female')}
                            >
                                <FaUser style={{ color: '#ec4899' }} /> 👩 Indian Female
                            </button>
                            <button
                                className={`persona-btn persona-male ${persona === 'indian-male' ? 'active' : ''}`}
                                onClick={() => handlePersonaChange('indian-male')}
                            >
                                <FaUserTie style={{ color: '#3b82f6' }} /> 👨 Indian Male
                            </button>
                            <button
                                className={`persona-btn persona-hindi-f ${persona === 'hindi-female' ? 'active' : ''}`}
                                onClick={() => handlePersonaChange('hindi-female')}
                            >
                                🇮🇳 Hindi Female
                            </button>
                            <button
                                className={`persona-btn persona-hindi-m ${persona === 'hindi-male' ? 'active' : ''}`}
                                onClick={() => handlePersonaChange('hindi-male')}
                            >
                                🇮🇳 Hindi Male
                            </button>
                        </div>
                    </div>

                    {/* Specific Voice Dropdown Selector */}
                    <div className="voice-select-group">
                        <label className="voice-select-label">
                            <span>INSTALLED VOICES ({voices.length})</span>
                            <span style={{ color: '#ec4899' }}>Browser Engine</span>
                        </label>
                        <select
                            className="voice-select-dropdown"
                            value={selectedVoice?.name || ''}
                            onChange={(e) => {
                                const v = voices.find(item => item.name === e.target.value);
                                if (v) {
                                    setSelectedVoice(v);
                                    setPersona('custom');
                                }
                            }}
                        >
                            {voices.map((v, i) => (
                                <option key={i} value={v.name}>
                                    {v.name} ({v.lang}) {v.lang.includes('IN') || v.lang.includes('hi') ? '🇮🇳' : ''}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Compact Color-Coded Sliders */}
                    <div className="sliders-group">
                        <div className="slider-row">
                            <div className="slider-header">
                                <span>Speed (Cadence)</span>
                                <span><strong className="speed-val">{rate.toFixed(2)}x</strong></span>
                            </div>
                            <input
                                type="range"
                                min="0.7"
                                max="1.3"
                                step="0.05"
                                value={rate}
                                onChange={(e) => setRate(parseFloat(e.target.value))}
                                className="slider-input speed"
                            />
                        </div>

                        <div className="slider-row">
                            <div className="slider-header">
                                <span>Pitch (Tone)</span>
                                <span><strong className="pitch-val">{pitch.toFixed(2)}</strong></span>
                            </div>
                            <input
                                type="range"
                                min="0.75"
                                max="1.4"
                                step="0.05"
                                value={pitch}
                                onChange={(e) => setPitch(parseFloat(e.target.value))}
                                className="slider-input pitch"
                            />
                        </div>

                        <div className="slider-row">
                            <div className="slider-header">
                                <span>Output Volume</span>
                                <span><strong className="vol-val">{Math.round(volume * 100)}%</strong></span>
                            </div>
                            <input
                                type="range"
                                min="0.1"
                                max="1.0"
                                step="0.05"
                                value={volume}
                                onChange={(e) => setVolume(parseFloat(e.target.value))}
                                className="slider-input volume"
                            />
                        </div>
                    </div>

                    {/* Toggles: Bell Chime, Bell Type Selector & Repetition */}
                    <div className="toggle-options-grid">
                        <label className="toggle-item">
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <FaBell style={{ color: enableChime ? '#f59e0b' : '#64748b' }} /> 
                                Pre-chime Venue Bell
                            </span>
                            <div className="toggle-switch">
                                <input
                                    type="checkbox"
                                    checked={enableChime}
                                    onChange={(e) => setEnableChime(e.target.checked)}
                                />
                                <span className="toggle-slider" />
                            </div>
                        </label>

                        {enableChime && (
                            <div className="toggle-item" style={{ cursor: 'default', flexDirection: 'column', alignItems: 'stretch', gap: '6px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#cbd5e1' }}>
                                        🔔 Bell Sound Type
                                    </span>
                                    <button
                                        onClick={() => playVenueChime(chimeType)}
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(234, 179, 8, 0.2))',
                                            border: '1px solid rgba(245, 158, 11, 0.5)',
                                            color: '#fbbf24',
                                            borderRadius: '5px',
                                            padding: '3px 10px',
                                            fontSize: '0.68rem',
                                            cursor: 'pointer',
                                            fontWeight: '600',
                                            letterSpacing: '0.5px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '4px'
                                        }}
                                        title="Preview selected bell sound"
                                    >
                                        <FaPlay style={{ fontSize: '0.55rem' }} /> PREVIEW
                                    </button>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                    {CHIME_TYPES.map(ct => (
                                        <button
                                            key={ct.id}
                                            onClick={() => setChimeType(ct.id)}
                                            title={ct.desc}
                                            style={{
                                                background: chimeType === ct.id 
                                                    ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.3), rgba(234, 179, 8, 0.25))' 
                                                    : 'rgba(255,255,255,0.04)',
                                                border: `1px solid ${chimeType === ct.id ? '#f59e0b' : 'rgba(255,255,255,0.1)'}`,
                                                color: chimeType === ct.id ? '#fbbf24' : '#94a3b8',
                                                borderRadius: '5px',
                                                padding: '3px 8px',
                                                fontSize: '0.68rem',
                                                cursor: 'pointer',
                                                fontWeight: chimeType === ct.id ? '700' : '400',
                                                transition: 'all 0.2s ease'
                                            }}
                                        >
                                            {ct.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="toggle-item" style={{ cursor: 'default' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <FaRedo style={{ color: repeatCount > 1 ? '#ec4899' : '#64748b' }} /> 
                                Repeat Loop
                            </span>
                            <div style={{ display: 'flex', gap: '4px' }}>
                                {[1, 2, 3].map(cnt => (
                                    <button
                                        key={cnt}
                                        onClick={() => setRepeatCount(cnt)}
                                        style={{
                                            background: repeatCount === cnt ? 'linear-gradient(135deg, rgba(236, 72, 153, 0.3), rgba(168, 85, 247, 0.3))' : 'rgba(255,255,255,0.05)',
                                            border: `1px solid ${repeatCount === cnt ? '#ec4899' : 'rgba(255,255,255,0.1)'}`,
                                            color: repeatCount === cnt ? '#f472b6' : '#94a3b8',
                                            borderRadius: '4px',
                                            padding: '2px 8px',
                                            fontSize: '0.72rem',
                                            cursor: 'pointer',
                                            fontWeight: repeatCount === cnt ? '700' : '400'
                                        }}
                                    >
                                        {cnt}x
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Row: Automated Text Recommendations & Presets */}
                <div className="templates-card">
                    <div className="card-title-row">
                        <h3 className="card-title">
                            <FaMagic /> AUTOMATED ANNOUNCEMENT RECOMMENDATIONS
                        </h3>
                        <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                            Click card to insert into editor or Quick Broadcast
                        </span>
                    </div>

                    {/* Multi-Color Category Filter Pills */}
                    <div className="category-chips-row">
                        {TEMPLATE_CATEGORIES.map(cat => (
                            <button
                                key={cat.id}
                                className={`category-chip ${cat.classKey} ${selectedCategory === cat.id ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Scrollable Container with Fixed Max Height */}
                    <div className="templates-scroll-container">
                        <div className="templates-grid">
                            {filteredTemplates.map((tpl, idx) => (
                                <div 
                                    key={idx} 
                                    className={`template-box tpl-${tpl.category}`}
                                    onClick={() => handleApplyTemplate(tpl.text)}
                                >
                                    <span className="template-tag">{tpl.tag}</span>
                                    <p className="template-text">"{tpl.text}"</p>
                                    <div className="template-box-footer">
                                        <span className="use-template-link">
                                            ✏️ Insert
                                        </span>
                                        <button
                                            className="broadcast-now-link"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setText(tpl.text);
                                                handleBroadcast(tpl.text);
                                            }}
                                        >
                                            <FaPlay style={{ fontSize: '0.6rem' }} /> Quick Broadcast
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* History Section */}
                {history.length > 0 && (
                    <div className="history-section">
                        <div className="card-title-row">
                            <h3 className="card-title">
                                <FaHistory /> RECENT BROADCAST HISTORY ({history.length})
                            </h3>
                            <button
                                className="pill-action-btn"
                                onClick={() => {
                                    setHistory([]);
                                    sessionStorage.removeItem('navonmesh_anchoring_history');
                                }}
                            >
                                <FaTrash /> Clear History
                            </button>
                        </div>

                        <div className="history-list">
                            {history.map(item => (
                                <div key={item.id} className="history-item">
                                    <p className="history-text">"{item.text}"</p>
                                    <div className="history-meta">
                                        <span>🕒 {item.time}</span>
                                        <span>🗣️ {item.voice}</span>
                                        <button
                                            className="btn-replay"
                                            onClick={() => {
                                                setText(item.text);
                                                handleBroadcast(item.text);
                                            }}
                                        >
                                            <FaRedo /> Replay
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminAnchoring;
