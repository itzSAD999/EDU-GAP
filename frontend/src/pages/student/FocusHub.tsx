import {
    Target,
    Zap,
    Brain,
    Clock,
    Flame,
    MessageSquare,
    ChevronRight,
    Trophy,
    Sparkles,
    AlertCircle,
    BookOpen,
    ShieldCheck
} from 'lucide-react';

export default function FocusHub() {
    const educatorFlags = [
        { id: 1, teacher: 'Mrs. Sarah Mensah', subject: 'Science', topic: 'Respiration & Photosynthesis', urgency: 'Critical', message: "Mastery below 40%. Student needs remediation before practical session on Friday.", xp: 300 },
        { id: 2, teacher: 'Dr. Kwesi Appiah', subject: 'Mathematics', topic: 'Quadratic Equations', urgency: 'Medium', message: "Consistency issues in home tasks. Suggesting 30-min targeted practice.", xp: 150 }
    ];

    const performanceGaps = [
        { subject: 'Science', topic: 'Cell Biology', score: 92, status: 'Elite', trend: 'stable' },
        { subject: 'Science', topic: 'Matter', score: 68, status: 'Gaining Ground', trend: 'up' },
        { subject: 'Mathematics', topic: 'Probability', score: 42, status: 'At Risk', trend: 'down', educatorNote: true }
    ];

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-netflix-red -translate-y-8 translate-x-8 group-hover:scale-110 transition-transform duration-1000">
                    <Target className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 text-netflix-red mb-4">
                        <Flame className="w-6 h-6 animate-bounce" />
                        <span className="text-sm font-black uppercase tracking-[0.4em]">Strategic Performance Core</span>
                    </div>
                    <div className="flex items-end gap-6 mb-4">
                        <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-none">Strategic <span className="text-netflix-red">Focus</span> Hub</h1>
                        <div className="mb-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-amber-400" />
                            <span className="text-[10px] font-black text-white uppercase tracking-widest leading-none">AI Optimized</span>
                        </div>
                    </div>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest leading-relaxed max-w-2xl italic">
                        Personalized remediation roadmap aggregating educator priorities, GPA-driven performance gaps, and targeted mastery boosters.
                    </p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                    <div className="space-y-8">
                        <div className="flex justify-between items-center px-4">
                            <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase flex items-center gap-3">
                                <MessageSquare className="w-6 h-6 text-netflix-red" /> Educator <span className="text-netflix-red">Directives</span>
                            </h2>
                            <button className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors">Mark All Read</button>
                        </div>

                        <div className="space-y-6">
                            {educatorFlags.map((flag) => (
                                <div key={flag.id} className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 hover:border-netflix-red/30 transition-all group relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-5">
                                        <AlertCircle className="w-20 h-20 text-netflix-red" />
                                    </div>
                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-netflix-red">
                                                    <Brain className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <div className="text-[10px] font-black text-netflix-red uppercase tracking-widest mb-1 italic">High Urgency • {flag.subject}</div>
                                                    <h3 className="text-xl font-black text-white uppercase tracking-tighter">{flag.topic}</h3>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm font-black text-white underline decoration-netflix-red decoration-2">+{flag.xp} XP</div>
                                                <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Remediation Reward</div>
                                            </div>
                                        </div>

                                        <div className="bg-black/40 p-6 rounded-3xl border border-white/5 mb-8">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="w-6 h-6 rounded-full bg-netflix-red/20 flex items-center justify-center text-[10px] font-black text-netflix-red">{flag.teacher[0]}</div>
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{flag.teacher}</span>
                                            </div>
                                            <p className="text-xs font-medium text-slate-300 italic leading-relaxed">"{flag.message}"</p>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <button className="netflix-button-primary py-4 px-10 text-[10px] font-black italic">LAUNCH MASTERCLASS</button>
                                            <button className="bg-white/5 hover:bg-white/10 py-4 px-10 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest transition-all">VIEW LAB MATERIALS</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-black/40 p-12 rounded-[4rem] border border-white/5">
                        <div className="flex justify-between items-center mb-12 border-b border-white/5 pb-8">
                            <div>
                                <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-1">Performance <span className="text-indigo-400">Gaps</span></h2>
                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic tracking-tighter">Automated detection from GPA & Quiz trajectory</p>
                            </div>
                            <Zap className="w-6 h-6 text-amber-400 animate-pulse" />
                        </div>

                        <div className="space-y-6">
                            {performanceGaps.map((gap, i) => (
                                <div key={i} className="flex items-center justify-between p-8 bg-netflix-gray/50 rounded-[2.5rem] border border-white/5 hover:border-white/10 transition-all group">
                                    <div className="flex items-center gap-8">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${gap.score < 50 ? 'bg-netflix-red/10 text-netflix-red' : 'bg-white/5 text-slate-500'}`}>
                                            {gap.score < 50 ? <AlertCircle className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{gap.subject}</div>
                                            <h4 className="text-lg font-black text-white uppercase tracking-tighter group-hover:text-netflix-red transition-colors">{gap.topic}</h4>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-12">
                                        <div className="text-right hidden sm:block">
                                            <div className={`text-2xl font-black italic tracking-tighter ${gap.score < 50 ? 'text-netflix-red' : 'text-emerald-400'}`}>{gap.score}%</div>
                                            <div className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em]">{gap.status}</div>
                                        </div>
                                        <button className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-500 hover:text-white transition-all transform group-hover:rotate-90">
                                            <ChevronRight className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-10">
                    <div className="bg-indigo-600 p-10 rounded-[4rem] shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-10 opacity-20 -rotate-12 translate-x-4 transition-transform group-hover:scale-110">
                            <Clock className="w-24 h-24 text-white" />
                        </div>
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <h3 className="text-xl font-black text-white italic uppercase tracking-tighter mb-4 leading-none">Deep Work <br /> Focus Session</h3>
                            <div className="text-5xl font-black text-white italic tracking-tighter mb-8">25:00</div>
                            <button className="w-full py-5 bg-white text-indigo-600 rounded-3xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-black hover:text-white transition-all italic">START SPRINT</button>
                        </div>
                    </div>

                    <div className="bg-netflix-gray p-10 rounded-[4rem] border border-white/5 space-y-10">
                        <div>
                            <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-8 px-2 italic">Quick Boosters</h3>
                            <div className="grid gap-4">
                                {[
                                    { title: 'Flashcard Sprint', sub: 'Terminologies', icon: <Zap className="w-4 h-4 text-amber-500" /> },
                                    { title: 'Formula Blitz', sub: 'Physics/Math', icon: <Flame className="w-4 h-4 text-netflix-red" /> },
                                    { title: 'Silent Library', sub: 'Reading Prep', icon: <BookOpen className="w-4 h-4 text-indigo-400" /> }
                                ].map((tool, i) => (
                                    <div key={i} className="flex items-center gap-4 p-5 bg-black/40 rounded-3xl border border-white/5 hover:border-white/20 hover:translate-x-1 transition-all cursor-pointer group">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-white/10 transition-colors">
                                            {tool.icon}
                                        </div>
                                        <div className="flex-1">
                                            <div className="text-xs font-black text-white uppercase tracking-tighter">{tool.title}</div>
                                            <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest italic">{tool.sub}</div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-slate-800" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-black/40 p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
                            <Trophy className="w-8 h-8 text-amber-500 mb-4" />
                            <h4 className="text-lg font-black text-white italic uppercase tracking-tighter mb-2">Weekly Goal</h4>
                            <div className="flex justify-between items-end">
                                <div className="text-2xl font-black text-white italic tracking-tighter">3 / 5</div>
                                <div className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-[8px] font-black uppercase tracking-widest">ON TRACK</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
