import {
    Activity,
    TrendingUp,
    ShieldCheck,
    Star,
    Sparkles,
} from 'lucide-react';

export default function PerformanceAnalytics() {
    const milestones = [
        { id: 1, title: 'Foundational Content', progress: 100, status: 'COMPLETED' },
        { id: 2, title: 'Mid-Tier Concepts', progress: 85, status: 'IN PROGRESS' },
        { id: 3, title: 'WASSCE Advanced Prep', progress: 40, status: 'LOCKED' }
    ];

    const subjectReadiness = [
        { subject: 'Integrated Science', score: 88, status: 'READY' },
        { subject: 'Core Mathematics', score: 72, status: 'STABILIZING' },
        { subject: 'English Language', score: 92, status: 'READY' },
        { subject: 'Social Studies', score: 65, status: 'AT RISK' }
    ];

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-netflix-red -translate-y-8 translate-x-8">
                    <Activity className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 text-netflix-red mb-4">
                        <TrendingUp className="w-6 h-6 animate-bounce" />
                        <span className="text-sm font-black uppercase tracking-[0.4em]">Readiness Audit</span>
                    </div>
                    <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase mb-2">Performance <span className="text-netflix-red">Deep-Dive</span></h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest leading-relaxed max-w-xl">
                        A detailed breakdown of your WASSCE readiness, milestone progression, and subject-specific stabilization.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Readiness Metrics */}
                <div className="lg:col-span-2 space-y-10">
                    <div className="bg-netflix-gray p-12 rounded-[3.5rem] border border-white/5">
                        <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-8">Subject <span className="text-netflix-red">Stabilization</span></h2>
                        <div className="space-y-6">
                            {subjectReadiness.map((item, i) => (
                                <div key={i} className="bg-black/40 p-6 rounded-2xl border border-white/5 flex flex-col gap-4">
                                    <div className="flex justify-between items-center">
                                        <div className="text-xs font-black text-white uppercase tracking-widest">{item.subject}</div>
                                        <div className={`text-[10px] font-black px-3 py-1 rounded-full ${item.status === 'READY' ? 'bg-emerald-500/20 text-emerald-400' :
                                            item.status === 'STABILIZING' ? 'bg-amber-500/20 text-amber-400' : 'bg-netflix-red/20 text-netflix-red'
                                            }`}>
                                            {item.status}
                                        </div>
                                    </div>
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-1000 ${item.score > 80 ? 'bg-emerald-500' : item.score > 70 ? 'bg-amber-500' : 'bg-netflix-red'
                                                }`}
                                            style={{ width: `${item.score}%` }}
                                        ></div>
                                    </div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">{item.score}% Readiness</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-black/40 p-12 rounded-[3.5rem] border border-white/5">
                        <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-8">Exam <span className="text-indigo-400">Milestones</span></h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {milestones.map((m) => (
                                <div key={m.id} className="bg-netflix-gray p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
                                    <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity ${m.progress === 100 ? 'text-emerald-500' : 'text-slate-500'}`}>
                                        <ShieldCheck className="w-12 h-12" />
                                    </div>
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest mb-2 leading-tight">{m.title}</h4>
                                    <div className="text-[8px] font-black text-slate-500 uppercase mb-4">{m.status}</div>
                                    <div className="text-3xl font-black text-white italic tracking-tighter">{m.progress}%</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* AI recommendations sidebar */}
                <div className="space-y-8">
                    <div className="bg-indigo-600 p-10 rounded-[3.5rem] shadow-2xl shadow-indigo-500/20 relative overflow-hidden">
                        <Sparkles className="absolute top-0 right-0 w-32 h-32 opacity-10 -translate-y-8 translate-x-8" />
                        <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-4 leading-none">AI Priority <br /> Fixes</h3>
                        <p className="text-[10px] text-indigo-100 font-bold uppercase tracking-widest mb-8">Generated 2 mins ago</p>

                        <div className="space-y-4">
                            <div className="bg-white/10 p-4 rounded-2xl border border-white/10 cursor-pointer hover:bg-white/20 transition-all">
                                <div className="text-[8px] font-black text-white uppercase tracking-widest mb-1 opacity-50">Integrated Science</div>
                                <div className="text-xs font-black text-white italic uppercase">Audit Nitrogen Cycle</div>
                            </div>
                            <div className="bg-white/10 p-4 rounded-2xl border border-white/10 cursor-pointer hover:bg-white/20 transition-all">
                                <div className="text-[8px] font-black text-white uppercase tracking-widest mb-1 opacity-50">Core Math</div>
                                <div className="text-xs font-black text-white italic uppercase">Master Trig Identities</div>
                            </div>
                        </div>

                        <button className="w-full mt-8 bg-black text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all">
                            SYNC TO LEARNING HUB
                        </button>
                    </div>

                    <div className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5">
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6 px-2">National Standing</div>
                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-netflix-red shadow-2xl">
                                <Star className="w-8 h-8 fill-current" />
                            </div>
                            <div>
                                <div className="text-3xl font-black text-white italic tracking-tighter">#4,210</div>
                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mt-1">NATIONWIDE RANK</div>
                            </div>
                        </div>
                        <div className="text-[8px] font-black text-emerald-400 uppercase tracking-widest italic leading-relaxed">
                            You are in the top 5% of students in the Volta Region.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
