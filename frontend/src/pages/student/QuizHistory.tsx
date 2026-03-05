import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    ClipboardList, CheckCircle, XCircle, Clock, TrendingUp,
    ChevronRight, ChevronDown, ShieldCheck, Zap, Filter,
    RotateCcw, BookOpen, Lock, AlertTriangle, Target, Brain
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
type QuizType = 'practice' | 'official';

interface Question {
    text: string;
    options: string[];
    correct: number;
    selected: number;
    explanation: string;
    topic: string; // for gap surfacing
}

interface QuizAttempt {
    id: number;
    title: string;
    subject: string;
    type: QuizType;
    facilitator?: string;
    score: number;
    total: number;
    date: string;
    duration: string;
    retakeAllowed?: boolean; // teacher-configured
    reviewed?: boolean;      // did student review this attempt?
    questions: Question[];
}

// ─── Mock data ─────────────────────────────────────────────────────────────────
const INITIAL_ATTEMPTS: QuizAttempt[] = [
    {
        id: 1, type: 'official', title: 'Mid-Term Assessment — Cell Biology',
        subject: 'Integrated Science', facilitator: 'Mrs. Abena Mensah',
        score: 14, total: 20, date: 'Mar 4, 2026', duration: '22 min',
        retakeAllowed: false, reviewed: false,
        questions: [
            { text: 'Which organelle is known as the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'], correct: 1, selected: 1, explanation: 'Mitochondria generate most of the ATP needed by the cell.', topic: 'Cell Organelles' },
            { text: 'What is the function of the cell membrane?', options: ['Store DNA', 'Control what enters & exits', 'Produce energy', 'Digest waste'], correct: 1, selected: 2, explanation: 'The cell membrane acts as a selective barrier.', topic: 'Cell Membrane' },
            { text: 'Which process do plants use to make food?', options: ['Respiration', 'Digestion', 'Photosynthesis', 'Fermentation'], correct: 2, selected: 2, explanation: 'Photosynthesis converts light, water and CO₂ into glucose.', topic: 'Photosynthesis' },
        ]
    },
    {
        id: 2, type: 'official', title: 'End-of-Unit Test — Ecosystems',
        subject: 'Integrated Science', facilitator: 'Mrs. Abena Mensah',
        score: 18, total: 20, date: 'Feb 28, 2026', duration: '25 min',
        retakeAllowed: true, reviewed: false,
        questions: [
            { text: 'What is a food chain?', options: ['A chain made of food', 'Transfer of energy', 'A grocery list', 'Types of animals'], correct: 1, selected: 1, explanation: 'A food chain shows how energy moves from producers to consumers.', topic: 'Food Chains' },
            { text: 'Decomposers break down:', options: ['Living plants', 'Solar energy', 'Dead organic matter', 'Water'], correct: 2, selected: 2, explanation: 'Decomposers like fungi and bacteria break down dead organisms.', topic: 'Decomposition' },
        ]
    },
    {
        id: 3, type: 'practice', title: 'Matter & States of Matter Practice',
        subject: 'Integrated Science',
        score: 8, total: 10, date: 'Mar 3, 2026', duration: '11 min',
        reviewed: false,
        questions: [
            { text: 'What is the state of water at 0°C?', options: ['Gas', 'Liquid', 'Solid', 'Plasma'], correct: 2, selected: 2, explanation: 'Water freezes to ice at 0°C.', topic: 'States of Matter' },
            { text: 'Evaporation occurs at:', options: ['Any temperature', 'Only 100°C', 'Below 0°C', 'Only at boiling'], correct: 0, selected: 0, explanation: 'Evaporation can occur at any temperature.', topic: 'States of Matter' },
        ]
    },
    {
        id: 4, type: 'practice', title: 'Core Maths — Algebra Basics',
        subject: 'Core Mathematics',
        score: 6, total: 10, date: 'Mar 2, 2026', duration: '14 min',
        reviewed: false,
        questions: [
            { text: 'Solve: 2x + 4 = 10', options: ['x=2', 'x=3', 'x=4', 'x=5'], correct: 1, selected: 3, explanation: '2x = 6, so x = 3.', topic: 'Linear Equations' },
            { text: 'What is 5²?', options: ['10', '15', '25', '50'], correct: 2, selected: 2, explanation: '5² = 25.', topic: 'Indices' },
        ]
    },
    {
        id: 5, type: 'practice', title: 'Chemical Symbols — Flashcard Quiz',
        subject: 'Integrated Science',
        score: 9, total: 10, date: 'Feb 26, 2026', duration: '8 min',
        reviewed: false,
        questions: [
            { text: "What is the chemical symbol for Gold?", options: ['Go', 'Au', 'Gd', 'Ag'], correct: 1, selected: 1, explanation: "Gold's symbol Au comes from Latin 'Aurum'.", topic: 'Chemical Symbols' },
            { text: 'The symbol Fe represents:', options: ['Fluorine', 'Fermium', 'Iron', 'Francium'], correct: 2, selected: 2, explanation: "Fe comes from Latin 'Ferrum' for Iron.", topic: 'Chemical Symbols' },
        ]
    },
];

// ─── Gap Recommendations derived from wrong answers ───────────────────────────
function getGapTopics(attempt: QuizAttempt): string[] {
    return [...new Set(
        attempt.questions
            .filter(q => q.selected !== q.correct)
            .map(q => q.topic)
    )];
}

// ─── Review Panel ─────────────────────────────────────────────────────────────
function ReviewPanel({ attempt, onClose }: { attempt: QuizAttempt; onClose: () => void }) {
    const gapTopics = getGapTopics(attempt);
    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-end p-4 overflow-auto">
            <div className="bg-netflix-gray w-full max-w-2xl rounded-[2.5rem] border border-white/10 shadow-2xl h-full overflow-y-auto">
                {/* Header */}
                <div className={`sticky top-0 z-10 px-8 py-6 border-b border-white/5 flex items-start justify-between backdrop-blur-md ${attempt.type === 'official' ? 'bg-indigo-950/90' : 'bg-netflix-gray/90'}`}>
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            {attempt.type === 'official'
                                ? <span className="text-[9px] font-black bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Official · Score Locked</span>
                                : <span className="text-[9px] font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1"><Zap className="w-3 h-3" /> Practice</span>
                            }
                            {attempt.type === 'official' && (
                                <span className="text-[9px] font-black bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1">
                                    <Lock className="w-3 h-3" /> {attempt.retakeAllowed ? 'Retake Available' : 'No Retake'}
                                </span>
                            )}
                        </div>
                        <h2 className="text-xl font-black text-white italic tracking-tighter">{attempt.title}</h2>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">{attempt.score}/{attempt.total} Correct · {attempt.date} · {attempt.facilitator ?? 'Self-Practice'}</p>
                    </div>
                    <button onClick={onClose} className="text-slate-600 hover:text-white transition-colors text-xl font-black">✕</button>
                </div>

                {/* Official quiz note */}
                {attempt.type === 'official' && (
                    <div className="mx-8 mt-6 p-5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
                        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2 mb-1">
                            <Lock className="w-3 h-3" /> Official Assessment — Score is locked
                        </p>
                        <p className="text-xs text-slate-400 font-medium">
                            Practising this topic after review won't change your official score of <strong className="text-white">{Math.round((attempt.score / attempt.total) * 100)}%</strong>.
                            {attempt.retakeAllowed
                                ? ' Your teacher has enabled a retake — a new attempt will create a separate official record.'
                                : ' Your teacher has not enabled retakes for this assessment.'}
                        </p>
                    </div>
                )}

                {/* Score summary */}
                <div className="px-8 py-6 border-b border-white/5">
                    <div className="flex gap-4">
                        <div className="flex-1 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 text-center">
                            <div className="text-2xl font-black text-emerald-400">{attempt.score}</div>
                            <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Correct</div>
                        </div>
                        <div className="flex-1 bg-netflix-red/10 border border-netflix-red/20 rounded-2xl p-4 text-center">
                            <div className="text-2xl font-black text-netflix-red">{attempt.total - attempt.score}</div>
                            <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Incorrect</div>
                        </div>
                        <div className="flex-1 bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                            <div className={`text-2xl font-black ${Math.round((attempt.score / attempt.total) * 100) >= 80 ? 'text-emerald-400' : Math.round((attempt.score / attempt.total) * 100) >= 60 ? 'text-amber-400' : 'text-netflix-red'}`}>
                                {Math.round((attempt.score / attempt.total) * 100)}%
                            </div>
                            <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Score</div>
                        </div>
                    </div>
                </div>

                {/* ✦ GAP PANEL — real-time study recommendations */}
                {gapTopics.length > 0 && (
                    <div className="mx-8 mt-6 bg-netflix-red/5 border border-netflix-red/20 rounded-2xl p-6 space-y-4">
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-netflix-red" />
                            <p className="text-[10px] font-black text-netflix-red uppercase tracking-widest">Gaps Detected — Study These Topics</p>
                        </div>
                        <div className="space-y-3">
                            {gapTopics.map(topic => (
                                <div key={topic} className="flex items-center justify-between bg-black/40 rounded-xl px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <Target className="w-4 h-4 text-netflix-red flex-shrink-0" />
                                        <div>
                                            <p className="text-sm font-black text-white">{topic}</p>
                                            <p className="text-[9px] text-slate-500 font-medium uppercase tracking-widest">Weak area · Practice recommended</p>
                                        </div>
                                    </div>
                                    <Link
                                        to={`/student/practice?topic=${encodeURIComponent(topic)}`}
                                        className="flex items-center gap-1 px-4 py-2 bg-netflix-red text-white rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-red-700 transition-all"
                                    >
                                        <Brain className="w-3 h-3" /> Practice
                                    </Link>
                                </div>
                            ))}
                        </div>
                        <p className="text-[9px] text-slate-600 font-medium">
                            ✦ Practising these topics updates your gap profile and study plan in real-time, but does not affect your official score above.
                        </p>
                    </div>
                )}

                {gapTopics.length === 0 && (
                    <div className="mx-8 mt-6 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-5 flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                        <p className="text-xs font-black text-emerald-400 uppercase tracking-widest">Perfect score — no gaps detected for this quiz!</p>
                    </div>
                )}

                {/* Questions */}
                <div className="px-8 py-6 space-y-6">
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Question Breakdown</h3>
                    {attempt.questions.map((q, qi) => {
                        const isCorrect = q.selected === q.correct;
                        return (
                            <div key={qi} className={`rounded-2xl border p-6 ${isCorrect ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-netflix-red/5 border-netflix-red/20'}`}>
                                <div className="flex items-start gap-3 mb-4">
                                    {isCorrect
                                        ? <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                                        : <XCircle className="w-5 h-5 text-netflix-red flex-shrink-0 mt-0.5" />
                                    }
                                    <div className="flex-1">
                                        <p className="font-black text-white text-sm leading-snug">Q{qi + 1}. {q.text}</p>
                                        <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Topic: {q.topic}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2 mb-4">
                                    {q.options.map((opt, oi) => (
                                        <div key={oi} className={`px-4 py-2 rounded-xl text-xs font-bold border ${oi === q.correct ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                                                : oi === q.selected && !isCorrect ? 'bg-netflix-red/20 border-netflix-red/40 text-netflix-red'
                                                    : 'bg-white/5 border-white/5 text-slate-500'
                                            }`}>
                                            {String.fromCharCode(65 + oi)}. {opt}
                                        </div>
                                    ))}
                                </div>
                                <div className="bg-black/40 rounded-xl p-4 text-[10px] font-bold text-slate-400 leading-relaxed">
                                    <span className="text-slate-300 font-black uppercase tracking-widest">Explanation: </span>{q.explanation}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Action bar */}
                <div className="sticky bottom-0 bg-netflix-gray/95 backdrop-blur-md border-t border-white/5 px-8 py-5 flex gap-4">
                    {attempt.type === 'practice' && (
                        <Link to="/student/practice" className="flex-1 flex items-center justify-center gap-2 py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all">
                            <RotateCcw className="w-4 h-4" /> Reattempt Practice
                        </Link>
                    )}
                    {attempt.type === 'official' && attempt.retakeAllowed && (
                        <button className="flex-1 flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-500 transition-all">
                            <RotateCcw className="w-4 h-4" /> Take Official Retake
                        </button>
                    )}
                    {attempt.type === 'official' && !attempt.retakeAllowed && (
                        <div className="flex-1 flex items-center justify-center gap-2 py-4 bg-white/5 border border-white/10 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest cursor-not-allowed">
                            <Lock className="w-4 h-4" /> Retake Locked by Teacher
                        </div>
                    )}
                    <button onClick={onClose} className="px-8 py-4 bg-white/5 border border-white/10 text-slate-400 rounded-2xl font-black text-xs uppercase tracking-widest hover:text-white transition-all">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function QuizHistory() {
    const navigate = useNavigate();
    const [attempts, setAttempts] = useState<QuizAttempt[]>(INITIAL_ATTEMPTS);
    const [filter, setFilter] = useState<'all' | 'practice' | 'official'>('all');
    const [expanded, setExpanded] = useState<number | null>(null);
    const [reviewing, setReviewing] = useState<QuizAttempt | null>(null);

    const openReview = (attempt: QuizAttempt) => {
        // Mark as reviewed — triggers gap update in the list
        setAttempts(prev => prev.map(a => a.id === attempt.id ? { ...a, reviewed: true } : a));
        setReviewing({ ...attempt, reviewed: true });
    };

    const filtered = filter === 'all' ? attempts : attempts.filter(a => a.type === filter);

    const totalPractice = attempts.filter(a => a.type === 'practice').length;
    const totalOfficial = attempts.filter(a => a.type === 'official').length;
    const avgScore = Math.round(attempts.reduce((sum, a) => sum + (a.score / a.total) * 100, 0) / attempts.length);

    return (
        <div className="max-w-4xl mx-auto space-y-10 pb-20">
            {reviewing && <ReviewPanel attempt={reviewing} onClose={() => setReviewing(null)} />}

            {/* Header */}
            <div className="bg-netflix-gray rounded-[3.5rem] p-12 border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-5"><ClipboardList className="w-64 h-64 text-indigo-400" /></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 text-indigo-400 mb-4">
                        <TrendingUp className="w-5 h-5 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Assessment History</span>
                    </div>
                    <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">
                        Quiz <span className="text-indigo-400">Record</span>
                    </h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-8">Review every attempt · Official scores are permanent · Practice gaps update your study plan.</p>
                    <div className="grid grid-cols-3 gap-6">
                        {[
                            { val: attempts.length.toString(), label: 'Total Attempts', color: 'text-white', bg: 'bg-black/40 border-white/5' },
                            { val: `${avgScore}%`, label: 'Avg Score', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
                            { val: totalOfficial.toString(), label: 'Official Tests', color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20' },
                        ].map((s, i) => (
                            <div key={i} className={`${s.bg} p-5 rounded-2xl border text-center`}>
                                <div className={`text-3xl font-black italic ${s.color}`}>{s.val}</div>
                                <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ✦ Score rule explainer */}
            <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-4 p-5 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl">
                    <ShieldCheck className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Official Assessments</p>
                        <p className="text-xs text-slate-500 font-medium">Score is locked after submission. Can only practice afterwards. Retake only if teacher enables it — creates a new official record.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
                    <Zap className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Practice Quizzes</p>
                        <p className="text-xs text-slate-500 font-medium">Scores do not affect official records. Retake freely. Each review updates your gap profile and surfaces what to study next.</p>
                    </div>
                </div>
            </div>

            {/* Filter row */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                    <Filter className="w-4 h-4 text-slate-600" />
                    {(['all', 'practice', 'official'] as const).map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${filter === f
                                ? f === 'official' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                                    : f === 'practice' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                                        : 'bg-white text-black'
                                : 'bg-white/5 text-slate-500 border border-white/5 hover:border-white/20 hover:text-white'}`}
                        >
                            {f === 'all' ? `All (${attempts.length})` : f === 'practice' ? `Practice (${totalPractice})` : `Official (${totalOfficial})`}
                        </button>
                    ))}
                </div>
                <button
                    onClick={() => navigate('/student/practice')}
                    className="flex items-center gap-2 px-5 py-2.5 bg-netflix-red text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-netflix-red transition-all shadow-lg shadow-netflix-red/20"
                >
                    <RotateCcw className="w-4 h-4" /> New Practice
                </button>
            </div>

            {/* Attempts list */}
            <div className="space-y-5">
                {filtered.map(attempt => {
                    const pct = Math.round((attempt.score / attempt.total) * 100);
                    const isOpen = expanded === attempt.id;
                    const isOfficial = attempt.type === 'official';
                    const gapTopics = getGapTopics(attempt);
                    return (
                        <div key={attempt.id} className={`rounded-[2rem] border transition-all ${isOfficial ? 'border-indigo-500/20 bg-indigo-950/30' : 'border-white/5 bg-netflix-gray'}`}>
                            {/* Row */}
                            <div className="flex items-center gap-6 p-7 cursor-pointer group" onClick={() => setExpanded(isOpen ? null : attempt.id)}>
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${isOfficial ? 'bg-indigo-500/20 text-indigo-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                    {isOfficial ? <ShieldCheck className="w-7 h-7" /> : <Zap className="w-7 h-7" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                                        <h3 className="font-black text-white text-sm tracking-tight truncate">{attempt.title}</h3>
                                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border flex-shrink-0 ${isOfficial ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'}`}>
                                            {isOfficial ? 'Official' : 'Practice'}
                                        </span>
                                        {isOfficial && !attempt.retakeAllowed && (
                                            <span className="text-[9px] font-black px-2 py-0.5 rounded-full border bg-white/5 text-slate-500 border-white/10 flex items-center gap-1 flex-shrink-0">
                                                <Lock className="w-2.5 h-2.5" /> Score Locked
                                            </span>
                                        )}
                                        {isOfficial && attempt.retakeAllowed && (
                                            <span className="text-[9px] font-black px-2 py-0.5 rounded-full border bg-amber-500/10 text-amber-400 border-amber-500/20 flex-shrink-0">Retake Available</span>
                                        )}
                                        {/* Real-time gap count after review */}
                                        {attempt.reviewed && gapTopics.length > 0 && (
                                            <span className="text-[9px] font-black px-2 py-0.5 rounded-full border bg-netflix-red/10 text-netflix-red border-netflix-red/20 flex items-center gap-1 flex-shrink-0">
                                                <AlertTriangle className="w-2.5 h-2.5" /> {gapTopics.length} gap{gapTopics.length > 1 ? 's' : ''} to study
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-[9px] font-black text-slate-600 uppercase tracking-widest flex-wrap">
                                        <span>{attempt.subject}</span>
                                        {isOfficial && attempt.facilitator && <><span>·</span><span>{attempt.facilitator}</span></>}
                                        <span>·</span>
                                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {attempt.duration}</span>
                                        <span>·</span>
                                        <span>{attempt.date}</span>
                                    </div>
                                </div>
                                <div className="text-right flex-shrink-0 hidden sm:block">
                                    <div className={`text-2xl font-black italic ${pct >= 80 ? 'text-emerald-400' : pct >= 60 ? 'text-amber-400' : 'text-netflix-red'}`}>{pct}%</div>
                                    <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{attempt.score}/{attempt.total}</div>
                                </div>
                                <ChevronDown className={`w-5 h-5 text-slate-600 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                            </div>

                            {/* Progress bar */}
                            <div className="mx-7 -mt-3 mb-4 h-1 bg-white/5 rounded-full overflow-hidden">
                                <div className={`h-full rounded-full transition-all ${pct >= 80 ? 'bg-emerald-500' : pct >= 60 ? 'bg-amber-500' : 'bg-netflix-red'}`} style={{ width: `${pct}%` }} />
                            </div>

                            {/* Expanded panel */}
                            {isOpen && (
                                <div className="px-7 pb-7 space-y-4 animate-in fade-in duration-300">
                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="bg-emerald-500/10 rounded-2xl p-4 text-center border border-emerald-500/15">
                                            <CheckCircle className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                                            <div className="text-lg font-black text-emerald-400">{attempt.score}</div>
                                            <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Correct</div>
                                        </div>
                                        <div className="bg-netflix-red/10 rounded-2xl p-4 text-center border border-netflix-red/15">
                                            <XCircle className="w-4 h-4 text-netflix-red mx-auto mb-1" />
                                            <div className="text-lg font-black text-netflix-red">{attempt.total - attempt.score}</div>
                                            <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Incorrect</div>
                                        </div>
                                        <div className="bg-white/5 rounded-2xl p-4 text-center border border-white/5">
                                            <BookOpen className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                                            <div className="text-lg font-black text-white">{attempt.total}</div>
                                            <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Questions</div>
                                        </div>
                                    </div>

                                    {/* Post-review gap notice */}
                                    {attempt.reviewed && gapTopics.length > 0 && (
                                        <div className="p-4 bg-netflix-red/5 border border-netflix-red/20 rounded-2xl flex items-start gap-3">
                                            <AlertTriangle className="w-4 h-4 text-netflix-red flex-shrink-0 mt-0.5" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[10px] font-black text-netflix-red uppercase tracking-widest mb-1">Study Plan Updated</p>
                                                <p className="text-xs text-slate-400 font-medium">Gaps added to your practice plan: <strong className="text-white">{gapTopics.join(', ')}</strong></p>
                                            </div>
                                            <Link to="/student/practice" className="flex-shrink-0 text-[9px] font-black text-netflix-red border border-netflix-red/30 px-3 py-2 rounded-xl hover:bg-netflix-red hover:text-white transition-all uppercase tracking-widest">
                                                Study Now
                                            </Link>
                                        </div>
                                    )}

                                    <button
                                        onClick={() => openReview(attempt)}
                                        className="w-full py-4 flex items-center justify-center gap-2 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-netflix-red hover:text-white transition-all"
                                    >
                                        <ChevronRight className="w-4 h-4" /> Review Questions & Answers
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
