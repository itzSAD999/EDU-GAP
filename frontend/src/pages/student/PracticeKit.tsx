import { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, ChevronRight, Timer, Play, Zap, Award, Activity, Brain } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PracticeKit() {
    const navigate = useNavigate();
    const [step, setStep] = useState('setup'); // setup, session, complete
    const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

    useEffect(() => {
        if (step === 'session' && timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        }
    }, [step, timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (step === 'session') {
        return (
            <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700 pb-12">
                {/* HUD */}
                <div className="flex justify-between items-center bg-netflix-gray p-6 rounded-[2rem] border border-white/5 shadow-2xl sticky top-4 z-50 netflix-glass">
                    <div className="flex items-center gap-4 px-6 border-r border-white/10">
                        <Timer className="w-6 h-6 text-netflix-red animate-pulse" />
                        <span className="font-black text-2xl text-white tabular-nums">{formatTime(timeLeft)}</span>
                    </div>
                    <div className="flex-1 mx-10 relative h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="absolute top-0 left-0 bottom-0 bg-netflix-red shadow-[0_0_15px_rgba(229,9,20,0.5)] transition-all duration-300" style={{ width: '40%' }}></div>
                    </div>
                    <button onClick={() => setStep('complete')} className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest px-6 transition-colors">
                        End Early
                    </button>
                </div>

                <div className="bg-netflix-gray p-12 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col justify-between">
                    <div className="absolute -top-10 -right-10 p-12 opacity-5">
                        <Brain className="w-64 h-64" />
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-10">
                            <span className="bg-netflix-red text-white text-[10px] font-black px-3 py-1 rounded uppercase tracking-widest">Active Recall</span>
                            <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">• Integrated Science: Cell Organelles</span>
                        </div>

                        <h2 className="text-4xl font-black text-white mb-16 leading-tight max-w-4xl tracking-tight">
                            Which organelle is responsible for generating the majority of the cell's ATP through oxidative phosphorylation?
                        </h2>

                        <div className="grid gap-4 max-w-3xl">
                            {['Nucleus', 'Mitochondria', 'Chloroplast', 'Ribosome'].map((opt, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setTimeout(() => setStep('complete'), 500)}
                                    className="group flex items-center justify-between p-8 bg-black/40 border border-white/5 rounded-[1.5rem] hover:border-netflix-red hover:bg-netflix-red/10 transition-all text-left"
                                >
                                    <div className="flex items-center gap-6">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xs font-black text-slate-500 border border-white/10 group-hover:bg-netflix-red group-hover:text-white group-hover:border-netflix-red">
                                            {idx + 1}
                                        </div>
                                        <span className="text-xl font-black text-slate-300 group-hover:text-white transition-colors">{opt}</span>
                                    </div>
                                    <ChevronRight className="w-6 h-6 text-slate-700 group-hover:text-netflix-red transition-transform group-hover:translate-x-1" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (step === 'complete') {
        return (
            <div className="max-w-4xl mx-auto text-center space-y-12 animate-in zoom-in duration-700 py-12">
                <div className="relative inline-block">
                    <div className="absolute inset-0 bg-netflix-red blur-[100px] opacity-20 animate-pulse"></div>
                    <Award className="w-32 h-32 text-netflix-red relative z-10 mx-auto drop-shadow-[0_0_20px_rgba(229,9,20,0.4)]" strokeWidth={1} />
                </div>

                <div className="space-y-4">
                    <h1 className="text-6xl font-black text-white tracking-tighter uppercase leading-none">Session Mastered!</h1>
                    <p className="text-slate-400 text-xl font-medium tracking-tight">You just analyzed and closed <span className="text-white font-bold">2 learning gaps</span> in Integrated Science.</p>
                </div>

                <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto">
                    <div className="bg-netflix-gray p-10 rounded-[2.5rem] border border-white/5 shadow-2xl group hover:bg-white/5 transition-all">
                        <div className="text-5xl font-black text-netflix-red mb-3 group-hover:scale-110 transition-transform">+45</div>
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">XP Earned</div>
                    </div>
                    <div className="bg-netflix-gray p-10 rounded-[2.5rem] border border-white/5 shadow-2xl group hover:bg-white/5 transition-all">
                        <div className="text-5xl font-black text-emerald-500 mb-3 group-hover:scale-110 transition-transform">100%</div>
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Accuracy</div>
                    </div>
                </div>

                <div className="bg-netflix-gray p-10 rounded-[3rem] text-left border border-white/5 shadow-2xl relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-10 opacity-5 group-hover:scale-110 transition-transform">
                        <Zap className="w-48 h-48 fill-white" />
                    </div>
                    <h3 className="text-white text-xl font-black mb-8 flex items-center gap-3 uppercase tracking-tighter">
                        <Activity className="w-6 h-6 text-netflix-red" /> Mastery Boosted
                    </h3>
                    <div className="space-y-4 relative z-10">
                        {[
                            { name: 'Organelle Functions', start: 42, end: 70 },
                            { name: 'Respiratory System', start: 88, end: 95 }
                        ].map((gap, i) => (
                            <div key={i} className="flex justify-between items-center bg-black/40 p-6 rounded-2xl border border-white/5">
                                <span className="text-slate-300 font-bold">{gap.name}</span>
                                <div className="flex items-center gap-4">
                                    <span className="text-xs font-black text-slate-500 line-through">{gap.start}%</span>
                                    <ChevronRight className="w-4 h-4 text-netflix-red" />
                                    <span className="text-lg font-black text-emerald-400">{gap.end}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    onClick={() => navigate('/student/dashboard')}
                    className="netflix-button-primary px-16 py-6 text-lg tracking-widest uppercase shadow-netflix-red/20"
                >
                    RETURN TO DASHBOARD
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-12 pb-12">
            {/* Immersive Billboard */}
            <div className="relative h-[450px] rounded-[3.5rem] overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/60 to-transparent z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    alt="Practice Kit Hero"
                />
                <div className="absolute inset-0 z-20 p-16 flex flex-col justify-center max-w-2xl">
                    <div className="flex items-center gap-2 text-netflix-red mb-6">
                        <Zap className="w-8 h-8 fill-current pulse" />
                        <span className="text-sm font-black uppercase tracking-[0.4em]">Personalized Remediation</span>
                    </div>
                    <h1 className="text-7xl font-black text-white mb-6 leading-none tracking-tighter uppercase">Practice<br />Kit Space</h1>
                    <p className="text-xl text-slate-200 mb-12 font-medium leading-relaxed">
                        We've identified <span className="text-netflix-red font-black">6 critical subtopics</span> across Integrated Science and Mathematics. Ready to close the gap?
                    </p>
                    <div className="flex gap-4 flex-wrap">
                        <button
                            onClick={() => setStep('session')}
                            className="netflix-button-primary py-5 px-12"
                        >
                            <Play className="w-6 h-6 fill-current" /> START REVIEW
                        </button>
                        <button
                            onClick={() => navigate('/student/learn')}
                            className="netflix-button-secondary py-5 px-10"
                        >
                            LEARN FIRST
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12 mt-10 px-2">
                <div className="lg:col-span-2">
                    <div className="bg-netflix-gray p-12 rounded-[3.5rem] border border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.4)] text-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-netflix-red/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="inline-flex justify-center items-center w-32 h-32 rounded-[2.5rem] bg-white/5 text-netflix-red mb-10 group-hover:scale-110 transition-transform shadow-2xl border border-white/5">
                            <Zap className="w-12 h-12 fill-current" />
                        </div>
                        <h2 className="text-4xl font-black text-white mb-4 tracking-tighter uppercase">Daily Gaps Sync</h2>
                        <p className="text-slate-400 mb-12 max-w-md mx-auto leading-relaxed font-medium">
                            This session is dynamically generated based on your <span className="text-white font-bold">post-quiz diagnostics</span>. The difficulty will adapt as you progress.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => setStep('session')}
                                className="netflix-button-primary py-5 px-16 text-sm uppercase tracking-widest"
                            >
                                START NOW
                            </button>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 shadow-2xl relative group">
                        <h3 className="font-black text-white mb-8 flex items-center gap-3 uppercase tracking-tighter text-xl">
                            <BookOpen className="w-7 h-7 text-netflix-red" /> Current Gaps
                        </h3>
                        <div className="space-y-4">
                            {[
                                { subject: 'Science', area: 'Respiration', level: 'Critical', color: 'text-netflix-red' },
                                { subject: 'Science', area: 'Matter', level: 'Weak', color: 'text-amber-500' },
                                { subject: 'Math', area: 'Linear Equations', level: 'Developing', color: 'text-indigo-400' },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between p-5 bg-black/40 rounded-3xl border border-white/5 group hover:bg-white/5 hover:border-white/10 transition-all cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-1.5 h-10 rounded-full ${item.level === 'Critical' ? 'bg-netflix-red' : 'bg-slate-700'}`}></div>
                                        <div>
                                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.subject}</div>
                                            <div className="font-black text-white">{item.area}</div>
                                        </div>
                                    </div>
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg bg-black/60 shadow-inner ${item.color}`}>
                                        {item.level}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-indigo-900/10 p-10 rounded-[3.5rem] border border-indigo-500/20 text-white overflow-hidden relative group">
                        <div className="absolute -bottom-10 -right-10 p-4 opacity-10 group-hover:scale-125 transition-transform duration-1000">
                            <CheckCircle2 className="w-48 h-48" />
                        </div>
                        <h3 className="font-black uppercase tracking-widest text-indigo-400 text-xs mb-4">Spaced Repetition</h3>
                        <div className="text-4xl font-black mb-2 tracking-tighter">4 DAY STREAK</div>
                        <p className="text-indigo-300 text-sm font-medium leading-relaxed">Closing gaps consistently improves long-term memory!</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
