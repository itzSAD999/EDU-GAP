import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ChevronLeft, ChevronRight, Zap, Trophy,
    CheckCircle2, XCircle, ArrowRight, ImageIcon
} from 'lucide-react';
import { useXP } from '../../context/XPContext';

type Mode = 'mcq' | 'fill' | 'visual';

interface Card {
    mode: Mode;
    front: string;
    back: string;
    options?: string[]; // for mcq
    image?: string;     // for visual
}

export default function PracticeSession() {
    const navigate = useNavigate();
    const { addXP } = useXP();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [sessionComplete, setSessionComplete] = useState(false);

    // Answering State
    const [typedAnswer, setTypedAnswer] = useState('');
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    // Hardcoded demo deck based on requested modes
    const deckData = {
        title: "Active Practice: Biology & Chemistry",
        subject: "Mixed STEM",
        cards: [
            {
                mode: 'fill',
                front: "Explain the process of osmosis in plant cells.",
                back: "The movement of water molecules from a region of higher water potential to lower passing through a semi-permeable membrane.",
            },
            {
                mode: 'mcq',
                front: "What is the pH range of an acidic solution?",
                options: ["pH > 7", "pH exactly 7", "pH < 7", "pH = 14"],
                back: "pH < 7",
            },
            {
                mode: 'visual',
                front: "Identify the indicated organelle in this cell diagram.",
                image: "mito", // acts as a flag for the placeholder
                options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi"],
                back: "Mitochondria",
            }
        ] as Card[]
    };

    const currentCard = deckData.cards[currentSlide];

    // Handle Keyboard Shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (isFlipped) {
                if (e.key === 'ArrowRight') handleNext();
                if (e.key === 'ArrowLeft') handlePrev();
            } else if (currentCard.mode === 'fill' && e.key === 'Enter' && typedAnswer.trim()) {
                submitAnswer(typedAnswer);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isFlipped, currentSlide, typedAnswer]);

    const submitAnswer = (ans: string) => {
        const correct = ans.toLowerCase().trim() === currentCard.back.toLowerCase().trim();
        setIsCorrect(correct);
        setIsFlipped(true);
        if (correct) addXP(15, 'Correct Practice Answer');
        else addXP(5, 'Practice Attempt');
    };

    const handleNext = () => {
        setIsFlipped(false);
        setTypedAnswer('');
        setIsCorrect(null);
        if (currentSlide < deckData.cards.length - 1) setCurrentSlide(p => p + 1);
        else setSessionComplete(true);
    };

    const handlePrev = () => {
        setIsFlipped(false);
        setTypedAnswer('');
        setIsCorrect(null);
        setCurrentSlide(p => Math.max(0, p - 1));
    };

    const progress = ((currentSlide + 1) / deckData.cards.length) * 100;

    if (sessionComplete) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center animate-in fade-in zoom-in duration-700">
                <div className="netflix-card max-w-2xl w-full p-16 text-center border-emerald-500/20 shadow-[0_0_100px_rgba(16,185,129,0.1)] rounded-[4rem]">
                    <div className="w-24 h-24 bg-emerald-500/10 rounded-[2rem] flex items-center justify-center mx-auto mb-10 text-emerald-500 shadow-inner">
                        <Trophy className="w-12 h-12 animate-bounce" />
                    </div>
                    <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-4 italic">Session Mastered</h2>
                    <p className="text-xl text-slate-400 mb-12 font-medium">
                        You completed the <span className="text-white font-black underline decoration-emerald-500 decoration-4">{deckData.title}</span> deck.
                    </p>
                    <button
                        onClick={() => navigate('/student/learn')}
                        className="w-full py-6 bg-white text-black rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all shadow-2xl flex items-center justify-center gap-4 group"
                    >
                        Return to Learning Center <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-20 pt-10">
            {/* Header */}
            <div className="flex justify-between items-center px-4">
                <button
                    onClick={() => navigate('/student/learn')}
                    className="flex items-center gap-3 text-slate-500 hover:text-white font-black text-xs uppercase tracking-widest transition-all group"
                >
                    <ChevronLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" /> Exit
                </button>
                <div className="text-center">
                    <span className="text-[10px] font-black text-netflix-red uppercase tracking-[0.4em] mb-1 block">Question Assessment</span>
                    <h1 className="text-2xl font-black text-white uppercase tracking-tight italic">{deckData.title}</h1>
                </div>
                <div className="flex items-center gap-3 bg-netflix-gray px-6 py-2 rounded-2xl border border-white/5">
                    <Zap className="w-4 h-4 text-amber-500 fill-current" />
                    <span className="text-xs font-black text-white">UP TO 15 XP</span>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="px-4">
                <div className="flex justify-between items-end mb-4">
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Step {currentSlide + 1} of {deckData.cards.length}</span>
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">{Math.round(progress)}% COMPLETE</span>
                </div>
                <div className="w-full bg-netflix-gray h-2 rounded-full overflow-hidden p-0.5 border border-white/5">
                    <div
                        className="h-full bg-gradient-to-r from-netflix-red to-indigo-600 rounded-full transition-all duration-700 shadow-[0_0_20px_rgba(229,9,20,0.5)]"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Flip Card Container */}
            <div className="relative perspective-2000 h-[600px] px-4">
                <div className={`relative w-full h-full transition-all duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>

                    {/* Front: Question & Input Mode */}
                    <div className="absolute inset-0 backface-hidden bg-netflix-gray border-2 border-white/10 rounded-[3rem] shadow-2xl flex flex-col p-12 overflow-hidden">
                        {/* Question Text */}
                        <h2 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tighter uppercase mb-6 italic">
                            {currentCard.front}
                        </h2>

                        {/* Visual Image Render */}
                        {currentCard.mode === 'visual' && (
                            <div className="w-full h-48 bg-black/40 rounded-2xl border border-white/10 mt-2 mb-8 flex flex-col items-center justify-center text-slate-600">
                                <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
                                <span className="font-black text-xs tracking-widest uppercase">Diagram Target Rendered Here</span>
                            </div>
                        )}

                        <div className="flex-1" />

                        {/* Input Area */}
                        <div className="w-full max-w-2xl mx-auto space-y-4 relative z-10">
                            {currentCard.mode === 'fill' ? (
                                <div className="space-y-4">
                                    <textarea
                                        value={typedAnswer}
                                        onChange={e => setTypedAnswer(e.target.value)}
                                        placeholder="Type your answer here..."
                                        className="w-full h-32 bg-black/50 border-2 border-white/10 rounded-2xl p-6 text-white font-bold placeholder-white/20 focus:outline-none focus:border-indigo-500 resize-none"
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                if (typedAnswer.trim()) submitAnswer(typedAnswer);
                                            }
                                        }}
                                    />
                                    <button
                                        onClick={() => submitAnswer(typedAnswer)}
                                        disabled={!typedAnswer.trim()}
                                        className="w-full py-4 bg-indigo-600 text-white font-black text-sm uppercase tracking-widest rounded-xl hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        Submit Answer
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {currentCard.options?.map((opt, i) => (
                                        <button
                                            key={i}
                                            onClick={() => submitAnswer(opt)}
                                            className="p-6 bg-black/40 border-2 border-white/5 rounded-2xl text-left hover:border-indigo-500 hover:bg-indigo-500/10 transition-all group"
                                        >
                                            <span className="font-black text-white text-lg tracking-tight group-hover:text-indigo-400">{opt}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Back: Truth & Result */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white border-2 border-white rounded-[3rem] shadow-2xl flex flex-col items-center justify-center p-16 text-center text-black">
                        {isCorrect ? (
                            <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mb-8 text-emerald-600">
                                <CheckCircle2 className="w-12 h-12" />
                            </div>
                        ) : (
                            <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center mb-8 text-red-600">
                                <XCircle className="w-12 h-12" />
                            </div>
                        )}

                        <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Correct Answer</div>
                        <h2 className="text-3xl md:text-4xl font-black leading-tight tracking-tighter uppercase italic text-black">
                            {currentCard.back}
                        </h2>

                        <div className="mt-12 w-full max-w-md">
                            <div className={`px-6 py-4 rounded-2xl border-2 font-black text-sm uppercase tracking-widest ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
                                {isCorrect ? 'Mastery Verified (+15 XP)' : 'Review Required (+5 XP)'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex justify-center items-center gap-12 px-4 transition-opacity duration-500" style={{ opacity: isFlipped ? 1 : 0.2, pointerEvents: isFlipped ? 'auto' : 'none' }}>
                <button
                    onClick={handlePrev} disabled={currentSlide === 0}
                    className="w-16 h-16 rounded-full border-2 border-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:border-white transition-all disabled:opacity-20"
                >
                    <ChevronLeft className="w-8 h-8" />
                </button>

                <div className="flex gap-4">
                    <button
                        onClick={handleNext}
                        className="bg-netflix-red text-white px-12 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-white hover:text-netflix-red transition-all shadow-[0_20px_40px_rgba(229,9,20,0.3)] flex items-center gap-4 group"
                    >
                        {currentSlide === deckData.cards.length - 1 ? 'FINISH SESSION' : 'NEXT QUESTION'}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>

                <button
                    onClick={handleNext} disabled={currentSlide === deckData.cards.length - 1}
                    className="w-16 h-16 rounded-full bg-white/5 border-2 border-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:border-white transition-all disabled:opacity-20"
                >
                    <ChevronRight className="w-8 h-8" />
                </button>
            </div>
        </div>
    );
}
