/**
 * TakeQuiz – Fully styled, dark-theme quiz experience with XP integration.
 * Supports MCQ questions with instant feedback, explanation reveal, and
 * a results screen that surfaces detected gaps and awards XP.
 */
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    Clock, CheckCircle2, XCircle, ChevronRight, Zap,
    Brain, TrendingUp, AlertTriangle, RotateCcw, Trophy
} from 'lucide-react';
import { useXP } from '../../context/XPContext';

interface Question {
    text: string;
    options: string[];
    correct: number;
    explanation: string;
    subtopic: string;
}

const QUIZ_DATA = {
    title: 'Cell Biology & Life Processes',
    subject: 'Integrated Science',
    totalTime: 900, // 15 min
    questions: [
        {
            text: 'What is the powerhouse of the cell?',
            options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Endoplasmic Reticulum'],
            correct: 1,
            explanation: 'Mitochondria generate ATP — the main energy currency — through cellular respiration.',
            subtopic: 'Cell Organelles',
        },
        {
            text: 'Which organelle is responsible for protein synthesis?',
            options: ['Golgi Apparatus', 'Lysosome', 'Ribosome', 'Vacuole'],
            correct: 2,
            explanation: 'Ribosomes translate mRNA into polypeptide chains — i.e. they make proteins.',
            subtopic: 'Protein Synthesis',
        },
        {
            text: 'The process by which plants make food using sunlight is called:',
            options: ['Respiration', 'Transpiration', 'Photosynthesis', 'Osmosis'],
            correct: 2,
            explanation: 'Photosynthesis converts CO₂ + H₂O + light energy → glucose + O₂.',
            subtopic: 'Photosynthesis',
        },
        {
            text: 'What does the cell membrane do?',
            options: [
                'Produces energy for the cell',
                'Controls what enters and exits the cell',
                'Stores DNA',
                'Makes ribosomes',
            ],
            correct: 1,
            explanation: 'The cell membrane is a selectively permeable barrier that regulates the movement of substances.',
            subtopic: 'Cell Membrane',
        },
    ] as Question[],
};

export default function TakeQuiz() {
    const navigate = useNavigate();
    const { completeQuiz } = useXP();

    const [currentQ, setCurrentQ] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [submitted, setSubmitted] = useState(false);
    const [answers, setAnswers] = useState<(number | null)[]>([]);
    const [showResults, setShowResults] = useState(false);
    const [timeLeft, setTimeLeft] = useState(QUIZ_DATA.totalTime);
    const [xpEarned, setXpEarned] = useState(0);

    const q = QUIZ_DATA.questions[currentQ];
    const isLast = currentQ === QUIZ_DATA.questions.length - 1;
    const correct = answers.filter((a, i) => a === QUIZ_DATA.questions[i]?.correct).length;

    // Timer
    useEffect(() => {
        if (showResults) return;
        const t = setInterval(() => setTimeLeft(s => {
            if (s <= 1) { setShowResults(true); return 0; }
            return s - 1;
        }), 1000);
        return () => clearInterval(t);
    }, [showResults]);

    const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

    const handleSubmit = () => {
        if (selected === null) return;
        setSubmitted(true);
        setAnswers(prev => { const nxt = [...prev]; nxt[currentQ] = selected; return nxt; });
    };

    const handleNext = () => {
        if (isLast) {
            const total = QUIZ_DATA.questions.length;
            const xp = completeQuiz(correct, total, 'official');
            setXpEarned(xp);
            setShowResults(true);
        } else {
            setSubmitted(false);
            setSelected(null);
            setCurrentQ(p => p + 1);
        }
    };

    const gaps = QUIZ_DATA.questions
        .filter((qu, i) => answers[i] !== null && answers[i] !== qu.correct)
        .map(qu => qu.subtopic);

    if (showResults) {
        const pct = Math.round((correct / QUIZ_DATA.questions.length) * 100);
        return (
            <div className="max-w-2xl mx-auto py-12 space-y-8 animate-in fade-in zoom-in-95 duration-700">
                {/* Score hero */}
                <div className="netflix-card p-12 border-white/5 text-center space-y-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/20 to-transparent" />
                    <div className="relative z-10">
                        <Trophy className="w-16 h-16 text-amber-400 mx-auto mb-4 drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]" />
                        <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic mb-2">Quiz Complete!</h1>
                        <p className="text-slate-500 font-black text-xs uppercase tracking-widest">
                            {QUIZ_DATA.title} · {QUIZ_DATA.subject}
                        </p>
                    </div>
                    <div className="relative z-10 grid grid-cols-3 gap-4">
                        {[
                            { val: `${correct}/${QUIZ_DATA.questions.length}`, label: 'Score', color: pct >= 70 ? 'text-emerald-400' : 'text-netflix-red' },
                            { val: `${pct}%`, label: 'Accuracy', color: 'text-white' },
                            { val: `+${xpEarned}`, label: 'XP Earned', color: 'text-amber-400' },
                        ].map((s, i) => (
                            <div key={i} className="bg-black/40 p-6 rounded-3xl border border-white/5">
                                <div className={`text-3xl font-black tracking-tighter ${s.color}`}>{s.val}</div>
                                <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Gaps detected */}
                {gaps.length > 0 && (
                    <div className="netflix-card p-8 border-netflix-red/10 space-y-4">
                        <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-netflix-red" /> Learning Gaps Detected
                        </h2>
                        <div className="space-y-2">
                            {gaps.map((gap, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-netflix-red/5 border border-netflix-red/10 rounded-2xl">
                                    <span className="text-sm font-black text-white">{gap}</span>
                                    <span className="text-[8px] font-black text-netflix-red uppercase tracking-widest border border-netflix-red/20 px-2 py-1 rounded-full">Added to Practice</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">These topics are now in your Practice Kit & Mastery Map.</p>
                    </div>
                )}

                {/* CTA */}
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => navigate('/student/dashboard')} className="py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                        Back to Dashboard
                    </button>
                    <Link to="/student/practice" className="py-4 bg-netflix-red text-white rounded-2xl font-black text-xs uppercase tracking-widest text-center flex items-center justify-center gap-2 hover:bg-red-600 transition-all shadow-lg shadow-netflix-red/20">
                        <Zap className="w-4 h-4" /> Practice Gaps
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Link to="/student/quiz-history" className="py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2">
                        <RotateCcw className="w-4 h-4" /> Quiz History
                    </Link>
                    <Link to="/student/progress" className="py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2">
                        <TrendingUp className="w-4 h-4" /> Mastery Map
                    </Link>
                </div>
            </div>
        );
    }

    const progress = ((currentQ + 1) / QUIZ_DATA.questions.length) * 100;

    return (
        <div className="max-w-3xl mx-auto py-10 space-y-8 pb-24 animate-in fade-in duration-500">
            {/* HUD */}
            <div className="flex items-center justify-between bg-netflix-gray p-6 rounded-2xl border border-white/5 sticky top-4 z-20">
                <div>
                    <div className="text-[8px] font-black text-netflix-red uppercase tracking-widest mb-0.5">Official Assessment</div>
                    <h1 className="text-sm font-black text-white uppercase tracking-tight">{QUIZ_DATA.title}</h1>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-xs font-black">
                        <span className="text-[9px] font-black text-slate-600 uppercase">Q {currentQ + 1}/{QUIZ_DATA.questions.length}</span>
                    </div>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-xs ${timeLeft < 120 ? 'bg-netflix-red/10 text-netflix-red border border-netflix-red/20 animate-pulse' : 'bg-white/5 border border-white/10 text-white'}`}>
                        <Clock className="w-4 h-4" /> {fmt(timeLeft)}
                    </div>
                </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-netflix-red to-indigo-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>

            {/* Question card */}
            <div className="netflix-card p-10 border-white/5 space-y-8">
                <div className="flex items-center justify-between">
                    <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">{q.subtopic}</span>
                    <Brain className="w-5 h-5 text-slate-700" />
                </div>
                <h2 className="text-2xl font-black text-white leading-snug tracking-tight">{q.text}</h2>

                <div className="space-y-3">
                    {q.options.map((opt, idx) => {
                        let cls = 'border-white/5 bg-black/30 text-slate-400 hover:border-white/20 hover:text-white';
                        if (submitted) {
                            if (idx === q.correct) cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-400';
                            else if (idx === selected) cls = 'border-netflix-red bg-netflix-red/10 text-netflix-red';
                            else cls = 'border-white/5 bg-black/20 text-slate-700 opacity-50';
                        } else if (selected === idx) {
                            cls = 'border-indigo-500 bg-indigo-500/10 text-white shadow-[0_0_20px_rgba(99,102,241,0.2)]';
                        }
                        return (
                            <button
                                key={idx}
                                disabled={submitted}
                                onClick={() => setSelected(idx)}
                                className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center gap-5 font-black text-sm ${cls}`}
                            >
                                <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black border flex-shrink-0 transition-all ${selected === idx && !submitted ? 'bg-indigo-500 border-indigo-500 text-white' : submitted && idx === q.correct ? 'bg-emerald-500 border-emerald-500 text-white' : submitted && idx === selected ? 'bg-netflix-red border-netflix-red text-white' : 'bg-white/5 border-white/10'}`}>
                                    {String.fromCharCode(65 + idx)}
                                </span>
                                <span>{opt}</span>
                                {submitted && idx === q.correct && <CheckCircle2 className="w-5 h-5 text-emerald-400 ml-auto flex-shrink-0" />}
                                {submitted && idx === selected && idx !== q.correct && <XCircle className="w-5 h-5 text-netflix-red ml-auto flex-shrink-0" />}
                            </button>
                        );
                    })}
                </div>

                {/* Explanation */}
                {submitted && (
                    <div className={`p-6 rounded-2xl border animate-in fade-in slide-in-from-bottom-2 duration-300 ${selected === q.correct ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-netflix-red/5 border-netflix-red/20'}`}>
                        <div className={`text-xs font-black uppercase tracking-widest mb-2 flex items-center gap-2 ${selected === q.correct ? 'text-emerald-400' : 'text-netflix-red'}`}>
                            {selected === q.correct ? <><CheckCircle2 className="w-4 h-4" /> Correct!</> : <><XCircle className="w-4 h-4" /> Incorrect — Here's the explanation:</>}
                        </div>
                        <p className="text-slate-300 text-sm font-medium leading-relaxed">{q.explanation}</p>
                    </div>
                )}

                {/* Action button */}
                <div className="flex justify-end pt-2">
                    {!submitted ? (
                        <button
                            disabled={selected === null}
                            onClick={handleSubmit}
                            className="flex items-center gap-2 px-10 py-4 bg-netflix-red text-white rounded-2xl font-black text-xs uppercase tracking-widest disabled:opacity-30 hover:bg-red-600 active:scale-95 transition-all shadow-lg shadow-netflix-red/20"
                        >
                            Submit Answer <ChevronRight className="w-4 h-4" />
                        </button>
                    ) : (
                        <button
                            onClick={handleNext}
                            className="flex items-center gap-2 px-10 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-500 hover:text-white active:scale-95 transition-all shadow-lg"
                        >
                            {isLast ? 'View Results' : 'Next Question'} <ChevronRight className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
