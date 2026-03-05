import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useXP } from '../../context/XPContext';
import {
    ChevronRight,
    ChevronLeft,
    CheckCircle2,
    Trophy,
    ArrowRight,
    Zap,
    Play,
    Activity,
    Brain,
    Eye,
    ThumbsUp,
    ThumbsDown,
    ZapOff,
    RotateCcw,
    Sparkles,
    ShieldCheck
} from 'lucide-react';

type Question = {
    id: number;
    text: string;
    options: string[];
    correct: number;
    explanation: string;
    type: 'mcq' | 'recall';
};

export default function QuizSession() {
    const navigate = useNavigate();
    const { completeQuiz } = useXP();
    const [step, setStep] = useState<'intro' | 'active' | 'results'>('intro');
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [confidence, setConfidence] = useState<'low' | 'med' | 'high' | null>(null);
    const [answers, setAnswers] = useState<(number | string)[]>([]);
    const [timeLeft, setTimeLeft] = useState(1200); // 20 mins
    const [isSubmitting, setIsSubmitting] = useState(false);

    const questions: Question[] = [
        {
            id: 1,
            type: 'mcq',
            text: "Which of the following organs is primarily responsible for pumping blood throughout the human body?",
            options: ["Lungs", "Brain", "Heart", "Stomach"],
            correct: 2,
            explanation: "The heart is a muscular organ that pumps blood through the blood vessels of the circulatory system."
        },
        {
            id: 2,
            type: 'recall',
            text: "Explain the process of Osmosis in plant cells.",
            options: [],
            correct: -1,
            explanation: "Osmosis is the net movement of water molecules from a region of higher water potential to a region of lower water potential through a partially permeable membrane."
        },
        {
            id: 3,
            type: 'mcq',
            text: "What is the primary function of Red Blood Cells?",
            options: ["Fighting infections", "Carrying oxygen", "Clotting blood", "Producing insulin"],
            correct: 1,
            explanation: "Red blood cells (erythrocytes) contain hemoglobin, which binds to oxygen and carries it to the body's tissues."
        }
    ];

    useEffect(() => {
        if (step === 'active' && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
            return () => clearInterval(timer);
        }
    }, [step, timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleNext = () => {
        const question = questions[currentQuestion];
        const newAnswers = [...answers];

        if (question.type === 'mcq' && selectedAnswer !== null) {
            newAnswers[currentQuestion] = selectedAnswer;
        } else if (question.type === 'recall' && confidence !== null) {
            newAnswers[currentQuestion] = confidence;
        } else {
            return;
        }

        setAnswers(newAnswers);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(prev => prev + 1);
            setSelectedAnswer(null);
            setIsRevealed(false);
            setConfidence(null);
        } else {
            handleFinish();
        }
    };

    const handleFinish = () => {
        setIsSubmitting(true);
        // Calculate score (count MCQ correct answers)
        const mcqCorrect = answers.filter((ans, i) => {
            const q = questions[i];
            return q.type === 'mcq' && ans === q.correct;
        }).length;
        const mcqTotal = questions.filter(q => q.type === 'mcq').length || 1;
        completeQuiz(mcqCorrect, mcqTotal, 'official');
        setTimeout(() => {
            setStep('results');
            setIsSubmitting(false);
        }, 1500);
    };

    if (step === 'intro') {
        return (
            <div className="max-w-4xl mx-auto py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="bg-netflix-gray rounded-[3rem] shadow-2xl border border-white/5 overflow-hidden relative group">
                    <div className="h-64 bg-gradient-to-br from-netflix-red to-indigo-900 relative">
                        <div className="absolute inset-0 bg-black/60"></div>
                        <img
                            src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2000&auto=format&fit=crop"
                            className="absolute inset-0 w-full h-full object-cover opacity-20"
                            alt="Quiz Cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20">
                                <Sparkles className="w-10 h-10 text-white fill-current animate-pulse" />
                            </div>
                        </div>
                    </div>

                    <div className="p-12 text-center relative z-10">
                        <h1 className="text-5xl font-black text-white mb-4 tracking-tighter uppercase italic">Premium <span className="text-netflix-red">Deck Player</span></h1>
                        <p className="text-slate-400 text-lg font-medium mb-12 max-w-2xl mx-auto italic">
                            Adaptive session with <span className="text-white font-bold uppercase">Active Recall</span> and <span className="text-white font-bold uppercase">Strategic Mastery</span> modes.
                        </p>

                        <div className="flex justify-center gap-12 mb-12">
                            <div className="text-center">
                                <Brain className="w-8 h-8 text-netflix-red mx-auto mb-2" />
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cognitive Load</div>
                                <div className="text-xs font-black text-white">HI-INTENSITY</div>
                            </div>
                            <div className="text-center">
                                <Zap className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Estimated XP</div>
                                <div className="text-xs font-black text-white">+850 XP</div>
                            </div>
                        </div>

                        <button
                            onClick={() => setStep('active')}
                            className="netflix-button-primary w-full max-w-md py-6 text-xl tracking-tighter shadow-netflix-red/30 rounded-2xl"
                        >
                            <Play className="w-6 h-6 fill-current" /> GENERATE TEST SPACE
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (step === 'active') {
        const question = questions[currentQuestion];
        const progress = ((currentQuestion + 1) / questions.length) * 100;

        return (
            <div className="max-w-5xl mx-auto space-y-8 pb-12">
                {/* HUD */}
                <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-2xl flex items-center justify-between sticky top-4 z-[100] netflix-glass">
                    <div className="flex items-center gap-6">
                        <button onClick={() => navigate(-1)} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all">
                            <ChevronLeft className="w-6 h-6 text-slate-500" />
                        </button>
                        <div>
                            <div className="text-[8px] font-black text-netflix-red uppercase tracking-[0.4em] mb-1">Session Protocol</div>
                            <h2 className="text-xl font-black text-white tracking-tight uppercase italic">{question.type === 'mcq' ? 'Strategic Mastery' : 'Active Recall'}</h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-10">
                        <div className="text-right">
                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Progress</div>
                            <div className="flex items-center gap-3">
                                <div className="h-1 w-24 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-netflix-red" style={{ width: `${progress}%` }}></div>
                                </div>
                                <span className="text-[10px] font-black text-white">{currentQuestion + 1}/{questions.length}</span>
                            </div>
                        </div>
                        <div className="w-px h-8 bg-white/5"></div>
                        <div className="text-right">
                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Time Left</div>
                            <div className={`text-xl font-black tabular-nums italic ${timeLeft < 300 ? 'text-netflix-red animate-pulse' : 'text-white'}`}>
                                {formatTime(timeLeft)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Deck Card */}
                <div className="perspective-1000">
                    <div className={`bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl min-h-[550px] flex flex-col justify-between transition-all duration-700 relative overflow-hidden ${isRevealed ? 'ring-2 ring-netflix-red/30 bg-black/40' : ''}`}>
                        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                            {question.type === 'mcq' ? <ShieldCheck className="w-64 h-64" /> : <Brain className="w-64 h-64" />}
                        </div>

                        <div className="relative z-10">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4 block">Question Assessment</span>
                            <h3 className="text-4xl font-black text-white mb-16 leading-tight tracking-tight italic uppercase">
                                {question.text}
                            </h3>

                            {question.type === 'mcq' ? (
                                <div className="grid md:grid-cols-2 gap-4">
                                    {question.options.map((option, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedAnswer(idx)}
                                            className={`p-8 text-left rounded-[2rem] border-2 font-black text-lg transition-all flex items-center gap-6 ${selectedAnswer === idx
                                                ? 'border-netflix-red bg-netflix-red/10 text-white shadow-2xl'
                                                : 'border-white/5 bg-black/20 text-slate-500 hover:border-white/10 hover:text-white'
                                                }`}
                                        >
                                            <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black border ${selectedAnswer === idx ? 'bg-white text-netflix-red border-white' : 'bg-white/5 border-white/10'}`}>
                                                {String.fromCharCode(65 + idx)}
                                            </span>
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="space-y-8">
                                    {!isRevealed ? (
                                        <button
                                            onClick={() => setIsRevealed(true)}
                                            className="w-full h-48 border-2 border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 text-slate-600 hover:text-white hover:border-netflix-red/50 hover:bg-netflix-red/5 transition-all group"
                                        >
                                            <Eye className="w-10 h-10 group-hover:scale-110 transition-all" />
                                            <span className="text-xs font-black uppercase tracking-[0.3em]">Tap to Reveal Insight</span>
                                        </button>
                                    ) : (
                                        <div className="bg-netflix-red/5 p-10 rounded-[2.5rem] border border-netflix-red/20 animate-in fade-in zoom-in-95 duration-500">
                                            <div className="flex items-center gap-3 text-netflix-red mb-6">
                                                <Zap className="w-5 h-5" />
                                                <span className="text-[10px] font-black uppercase tracking-widest">Mastery Explanation</span>
                                            </div>
                                            <p className="text-2xl font-medium text-white leading-relaxed italic">
                                                {question.explanation}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Adaptive Feedbacks */}
                        <div className="mt-16 pt-10 border-t border-white/5 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                            {question.type === 'mcq' && selectedAnswer !== null ? (
                                <div className="space-y-4 w-full md:w-auto">
                                    <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Self-Assessment Stability</div>
                                    <div className="flex gap-3">
                                        {[
                                            { id: 'low', icon: <ZapOff className="w-4 h-4" />, label: 'Guessed' },
                                            { id: 'med', icon: <Activity className="w-4 h-4" />, label: 'Uncertain' },
                                            { id: 'high', icon: <CheckCircle2 className="w-4 h-4" />, label: 'Confident' }
                                        ].map((conf) => (
                                            <button
                                                key={conf.id}
                                                onClick={() => setConfidence(conf.id as 'low' | 'med' | 'high')}
                                                className={`px-6 py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${confidence === conf.id
                                                    ? 'bg-white text-black border-white shadow-xl'
                                                    : 'bg-black/40 text-slate-500 border-white/5 hover:text-white'
                                                    }`}
                                            >
                                                {conf.icon} {conf.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : question.type === 'recall' && isRevealed ? (
                                <div className="space-y-4 w-full md:w-auto">
                                    <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">How strong was your recall?</div>
                                    <div className="flex gap-3">
                                        {[
                                            { id: 'hard', icon: <RotateCcw className="w-4 h-4" />, label: 'Failed' },
                                            { id: 'good', icon: <ThumbsDown className="w-4 h-4" />, label: 'Partial' },
                                            { id: 'easy', icon: ThumbsUp, label: 'Mastered' }
                                        ].map((r) => (
                                            <button
                                                key={r.id}
                                                onClick={() => setConfidence(r.id as 'low' | 'med' | 'high')}
                                                className={`px-6 py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${confidence === r.id
                                                    ? 'bg-netflix-red text-white border-netflix-red shadow-xl'
                                                    : 'bg-black/40 text-slate-500 border-white/5 hover:text-white'
                                                    }`}
                                            >
                                                {typeof r.icon === 'function' ? <r.icon className="w-4 h-4" /> : r.icon} {r.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : <div className="flex-1"></div>}

                            <button
                                disabled={(question.type === 'mcq' && selectedAnswer === null) || (question.type === 'recall' && !isRevealed) || (isRevealed && confidence === null) || isSubmitting}
                                onClick={handleNext}
                                className="netflix-button-primary bg-white text-black px-12 py-5 rounded-2xl text-[10px] items-center gap-3 disabled:opacity-20 transition-all font-black uppercase tracking-widest hover:scale-105 active:scale-95 group"
                            >
                                {isSubmitting ? 'SECURELY SAVING...' : currentQuestion === questions.length - 1 ? 'CONCLUDE SESSION' : 'NEXT PROTOCOL'}
                                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (step === 'results') {
        return (
            <div className="max-w-4xl mx-auto py-12 animate-in fade-in duration-1000">
                <div className="bg-netflix-gray rounded-[4rem] border border-white/5 overflow-hidden shadow-2xl text-center">
                    <div className="h-80 bg-gradient-to-br from-netflix-red to-black flex flex-col items-center justify-center p-12 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10">
                            <Activity className="w-full h-full scale-[2] rotate-12" />
                        </div>
                        <div className="relative z-10">
                            <Trophy className="w-24 h-24 text-amber-500 mb-6 mx-auto drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]" />
                            <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-2">Diagnostic <span className="text-netflix-red">Sync</span> Complete</h2>
                            <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px]">Mastery Heatmap Updated</p>
                        </div>
                    </div>

                    <div className="p-16">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                            {[
                                { label: 'XP GAIN', val: '+850', color: 'text-amber-500' },
                                { label: 'ACCURACY', val: '92%', color: 'text-white' },
                                { label: 'PACE', val: '1.2m/c', color: 'text-white' },
                                { label: 'GAP LIFT', val: '+12%', color: 'text-emerald-500' }
                            ].map((stat, i) => (
                                <div key={i} className="bg-black/40 p-8 rounded-[2rem] border border-white/5">
                                    <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-2">{stat.label}</div>
                                    <div className={`text-3xl font-black italic tracking-tighter ${stat.color}`}>{stat.val}</div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white/5 p-10 rounded-[3rem] border border-white/10 mb-16 text-left relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Sparkles className="w-24 h-24 text-netflix-red" />
                            </div>
                            <h4 className="text-xl font-black text-white italic mb-4 uppercase tracking-tighter">AI Remediation Roadmap</h4>
                            <p className="text-slate-400 font-medium leading-relaxed italic max-w-2xl">
                                We've detected a high delay during <span className="text-white">Osmosis Protocol</span>. Your next Personal Lab session will focus on molecular membrane active recall.
                            </p>
                            <div className="mt-8 flex gap-3">
                                <button className="netflix-button-primary bg-netflix-red text-white text-[10px] py-3 px-6 rounded-xl hover:scale-105 transition-all">
                                    <Zap className="w-4 h-4" /> START GAP REPAIR
                                </button>
                                <button className="netflix-button-secondary bg-white/10 border-none text-[10px] py-3 px-6 rounded-xl text-slate-400 hover:text-white transition-all">
                                    VIEW FULL AUDIT
                                </button>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button onClick={() => navigate('/student/learn')} className="flex-1 py-6 bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white font-black uppercase tracking-widest text-[10px] rounded-[1.5rem] transition-all">
                                Return to Base
                            </button>
                            <button onClick={() => navigate('/student/assignments')} className="flex-1 netflix-button-primary py-6 text-[10px] uppercase tracking-widest rounded-[1.5rem] bg-white text-black hover:bg-netflix-red hover:text-white group">
                                Next Assignment <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return null;
}
