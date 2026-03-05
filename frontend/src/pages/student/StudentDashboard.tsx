import { useNavigate } from 'react-router-dom';
import {
    TrendingUp,
    Trophy,
    MapPin,
    Activity,
    Brain,
    Zap,
    ShieldCheck,
    Sparkles,
    Play,
    Building2,
    Users
} from 'lucide-react';
import { useXP } from '../../context/XPContext';

export default function StudentDashboard() {
    const navigate = useNavigate();
    const { xp, level, xpProgress, xpToNextLevel, streak } = useXP();

    const focusAreas = [
        { subject: 'Science', topic: 'Cell Biology', mastery: 92, grade: 'A1', trending: 'up' },
        { subject: 'Science', topic: 'Respiration', mastery: 45, grade: 'C6', trending: 'down', alert: true },
        { subject: 'Science', topic: 'Matter', mastery: 68, grade: 'B3', trending: 'up' },
        { subject: 'Science', topic: 'Forces', mastery: 82, grade: 'A1', trending: 'stable' },
        { subject: 'Science', topic: 'Genetics', mastery: 35, grade: 'E8', trending: 'down', alert: true },
    ];

    const subjects = [
        { name: 'Science', grade: 'B2', mastery: 74 },
        { name: 'Mathematics', grade: 'A1', mastery: 96 },
        { name: 'English', grade: 'C4', mastery: 62 },
        { name: 'Social Studies', grade: 'B3', mastery: 71 }
    ];

    return (
        <div className="max-w-7xl mx-auto py-12 px-6 space-y-12 pb-32">

            {/* ULTRA PROMINENT PROFILE PORTABILITY BANNER */}
            <div
                onClick={() => navigate('/student/profile')}
                className="relative bg-netflix-gray rounded-[4rem] overflow-hidden group cursor-pointer border border-white/5 shadow-2xl hover:border-indigo-500/30 transition-all duration-700"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/40 via-transparent to-netflix-red/10 z-10"></div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 group-hover:scale-105 transition-transform duration-1000"></div>

                <div className="relative z-20 p-12 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex items-center gap-10">
                        <div className="w-40 h-40 rounded-[2.5rem] bg-indigo-600 flex items-center justify-center text-7xl font-black text-white shadow-2xl outline outline-8 outline-white/5 border-2 border-white/20 group-hover:rotate-3 transition-transform">
                            OK
                        </div>
                        <div>
                            <div className="flex flex-wrap items-center gap-4 mb-4">
                                <span className="bg-netflix-red px-6 py-2 rounded-full text-[12px] font-black text-white uppercase tracking-[0.4em] shadow-lg shadow-netflix-red/20">
                                    MoE VERIFIED
                                </span>
                                <div className="flex items-center gap-3">
                                    <span className="bg-emerald-500/20 px-4 py-2 rounded-xl text-[10px] font-black text-emerald-400 uppercase tracking-widest border border-emerald-500/20 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></div>
                                        SYNC ACTIVE
                                    </span>
                                    <span className="bg-indigo-500/20 px-4 py-2 rounded-xl text-[10px] font-black text-indigo-400 uppercase tracking-widest border border-indigo-500/20 flex items-center gap-2">
                                        <MapPin className="w-3 h-3" /> VOLTA, GH
                                    </span>
                                </div>
                            </div>
                            <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase mb-2">Profile <span className="text-indigo-400">Portability</span></h1>
                            <p className="text-slate-400 text-xs font-black uppercase tracking-widest leading-relaxed italic">
                                Institutional transition identity enabled. Manage settings &rarr;
                            </p>
                        </div>
                    </div>
                    <div className="text-right flex flex-col items-end">
                        <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-2">MoE Sync Health</div>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className={`w-2 h-10 rounded-full ${i < 6 ? 'bg-indigo-500 shadow-[0_0_10px_rgba(79,70,229,0.5)]' : 'bg-white/10 animate-pulse'}`}></div>
                            ))}
                        </div>
                        <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-4 italic">98.2% SYNCED</div>
                    </div>
                </div>
            </div>

            {/* ── XP Live Stats Bar ─────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total XP', val: xp.toLocaleString(), sub: 'Earned this term', color: 'text-amber-400' },
                    { label: 'Level', val: `Lv. ${level}`, sub: `${xpToNextLevel} XP to next`, color: 'text-indigo-400' },
                    { label: 'Streak', val: `${streak} days`, sub: 'Consecutive practice', color: 'text-emerald-400' },
                    { label: 'Progress', val: `${xpProgress}%`, sub: 'To next level', color: 'text-netflix-red' },
                ].map((stat, i) => (
                    <div key={i} className="netflix-card p-6 border-white/5 hover:scale-105 transition-all cursor-default group">
                        <div className={`text-2xl font-black tracking-tighter ${stat.color}`}>{stat.val}</div>
                        <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">{stat.label}</div>
                        <div className="text-[8px] text-slate-700 uppercase tracking-widest mt-0.5">{stat.sub}</div>
                        {i === 1 && (
                            <div className="mt-3 w-full bg-black h-1 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${xpProgress}%` }} />
                            </div>
                        )}
                    </div>
                ))}

            </div>

            {/* Institutional Pulse (School/Class Overview) */}
            <div className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 transition-transform group-hover:scale-[1.7]">
                    <Building2 className="w-48 h-48 text-indigo-400" />
                </div>
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-2">Institutional <span className="text-indigo-400">Pulse</span></h3>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">Lincoln International High School • Division 1 Standing</p>
                        </div>
                        <div className="bg-white/5 px-6 py-3 rounded-2xl border border-white/10">
                            <span className="text-xs font-black text-white uppercase tracking-widest">Form 3 Science A</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { label: 'Class Rank', value: '4 / 38', sub: 'Top 10%', icon: <Trophy className="w-5 h-5 text-amber-400" /> },
                            { label: 'Attendance', value: '98.4%', sub: 'Exemplary', icon: <Activity className="w-5 h-5 text-emerald-400" /> },
                            { label: 'Participation', value: 'Elite', sub: 'Active Learner', icon: <Users className="w-5 h-5 text-indigo-400" /> },
                            { label: 'School Standing', value: 'A+', sub: 'National Rank #12', icon: <Building2 className="w-5 h-5 text-netflix-red" /> }
                        ].map((stat, i) => (
                            <div key={i} className="bg-black/40 p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-all">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                                        {stat.icon}
                                    </div>
                                    <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-tight">{stat.label}</span>
                                </div>
                                <div className="text-xl font-black text-white italic tracking-tighter uppercase">{stat.value}</div>
                                <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-1 italic">{stat.sub}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                <div className="lg:col-span-3 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Predicted Grade Card */}
                        <div
                            onClick={() => navigate('/student/predictor')}
                            className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 relative overflow-hidden group cursor-pointer hover:border-netflix-red/30 transition-all shadow-2xl"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5 text-netflix-red group-hover:scale-110 transition-transform">
                                <TrendingUp className="w-48 h-48" />
                            </div>
                            <div className="relative z-10 flex flex-col justify-between h-full">
                                <div>
                                    <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">Aggregate Prediction</h4>
                                    <div className="flex items-end gap-4 mb-4">
                                        <span className="text-7xl font-black text-white italic tracking-tighter">B+</span>
                                        <span className="text-emerald-400 text-sm font-black mb-3 uppercase tracking-widest flex items-center gap-2">
                                            <TrendingUp className="w-4 h-4" /> Trending Up
                                        </span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-widest border-t border-white/5 pt-6">
                                    <span>14 Recent Audits</span>
                                    <span className="text-white flex items-center gap-1 font-black underline italic">DETAILS &rarr;</span>
                                </div>
                            </div>
                        </div>

                        {/* Remediation Quick Card */}
                        <div
                            onClick={() => navigate('/student/focus')}
                            className="bg-netflix-red p-10 rounded-[3.5rem] relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-all shadow-2xl shadow-netflix-red/20"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-48 h-48 text-white" />
                            </div>
                            <div className="relative z-10 flex flex-col justify-between h-full">
                                <div className="flex items-center gap-3 mb-6">
                                    <Sparkles className="w-5 h-5 animate-pulse text-white" />
                                    <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Educator Gap Sync</span>
                                </div>
                                <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-tight mb-8">Respiration flagged for remediation</h4>
                                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-center">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Acknowledge Security Protocol</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Academic Detail Section */}
                    <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden">
                        <div className="flex justify-between items-start mb-12">
                            <div>
                                <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase leading-none">Academic <span className="text-netflix-red">Summary</span></h2>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">Syllabus coverage vs predicted grade.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {subjects.map((s, i) => (
                                <div key={i} className="bg-black/40 p-6 rounded-[2.5rem] border border-white/5 group hover:border-netflix-red/30 transition-all flex flex-col items-center text-center">
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">{s.name}</div>
                                    <div className={`text-3xl font-black italic mb-3 ${s.grade === 'A1' ? 'text-emerald-400' : 'text-white'}`}>{s.grade}</div>
                                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full ${s.grade === 'A1' ? 'bg-emerald-500' : 'bg-netflix-red'}`} style={{ width: `${s.mastery}%` }}></div>
                                    </div>
                                    <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-2">{s.mastery}% Mastery</div>
                                </div>
                            ))}
                        </div>

                        {/* Intelligence Cards Row */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                            <div
                                onClick={() => navigate('/student/predictor')}
                                className="bg-black/40 p-8 rounded-[3rem] border border-white/5 group hover:border-netflix-red/30 transition-all cursor-pointer"
                            >
                                <div className="text-4xl font-black text-white italic tracking-tighter mb-4">B+</div>
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">PREDICTED GRADE</h4>
                                <div className="text-[10px] font-black text-emerald-400 uppercase italic flex items-center gap-2">
                                    <Activity className="w-3 h-3" /> TRENDING UP
                                </div>
                            </div>
                            <div
                                onClick={() => navigate('/student/analytics')}
                                className="bg-black/40 p-8 rounded-[3rem] border border-white/5 group hover:border-indigo-500/30 transition-all cursor-pointer"
                            >
                                <div className="text-4xl font-black text-white italic tracking-tighter mb-4">82%</div>
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">WASSCE READY</h4>
                                <div className="text-[10px] font-black text-indigo-400 uppercase italic">JHS FINAL PHASE</div>
                            </div>
                            <div
                                onClick={() => navigate('/student/learn')}
                                className="bg-black/40 p-8 rounded-[3rem] border border-white/5 group hover:border-emerald-500/30 transition-all cursor-pointer"
                            >
                                <div className="text-4xl font-black text-white italic tracking-tighter mb-4">12</div>
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">MASTERED TOPICS</h4>
                                <div className="text-[10px] font-black text-emerald-400 uppercase italic">REGIONAL TOP 5%</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-10">
                    <div
                        onClick={() => navigate('/student/analytics')}
                        className="bg-netflix-gray p-8 rounded-[3rem] border border-white/5 shadow-xl group cursor-pointer hover:border-white/20 transition-all"
                    >
                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6 text-center">National Standing</h4>
                        <div className="flex items-center justify-center gap-6 mb-8">
                            <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-netflix-red shadow-2xl">
                                <Trophy className="w-10 h-10" />
                            </div>
                            <div>
                                <div className="text-4xl font-black text-white italic tracking-tighter">TOP 5%</div>
                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mt-1">VOLTA REGION</div>
                            </div>
                        </div>
                        <div className="bg-indigo-600/10 p-4 rounded-2xl border border-indigo-500/20 text-center">
                            <span className="text-[8px] font-black text-indigo-400 uppercase tracking-[0.2em]">SYNCED TO MOE PORTAL</span>
                        </div>
                    </div>

                    <div className="bg-netflix-gray p-8 rounded-[3.5rem] border border-white/5 shadow-2xl">
                        <div className="flex items-center gap-4 mb-8">
                            <Activity className="w-6 h-6 text-netflix-red" />
                            <h3 className="text-xl font-black text-white italic tracking-tighter uppercase leading-none">Focus <br /> Intelligence</h3>
                        </div>
                        <div className="space-y-4">
                            {focusAreas.map((area, i) => (
                                <div key={i} className={`p-5 rounded-3xl border transition-all ${area.alert ? 'bg-netflix-red/5 border-netflix-red/20' : 'bg-black/30 border-white/5'}`}>
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="text-xs font-black text-white italic uppercase tracking-tighter">{area.topic}</div>
                                        <div className={`text-lg font-black italic ${area.alert ? 'text-netflix-red' : 'text-emerald-400'}`}>{area.mastery}%</div>
                                    </div>
                                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full transition-all duration-1000 ${area.alert ? 'bg-netflix-red' : 'bg-emerald-500'}`} style={{ width: `${area.mastery}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-netflix-gray p-8 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <Brain className="w-32 h-32 text-white" />
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-10 h-10 bg-netflix-red/10 rounded-xl flex items-center justify-center border border-netflix-red/20 text-netflix-red">
                                    <Zap className="w-5 h-5" />
                                </div>
                                <h2 className="text-lg font-black text-white italic tracking-tighter uppercase">Educator IQ</h2>
                            </div>
                            <p className="text-[10px] font-black text-slate-400 italic leading-relaxed">"Focus on Respiration. B2+ stability requires immediate gap closure."</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="bg-netflix-red p-10 rounded-[4rem] relative overflow-hidden group shadow-2xl shadow-netflix-red/20">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 group-hover:scale-105 transition-transform duration-1000"></div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex items-center gap-8">
                        <div className="w-20 h-20 bg-white text-black rounded-3xl flex items-center justify-center shadow-2xl group-hover:rotate-6 transition-transform">
                            <Play className="w-10 h-10 fill-current" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase leading-none mb-2">Respiration Master Class</h2>
                            <div className="flex items-center gap-4">
                                <span className="bg-white/20 px-4 py-1 rounded-lg text-[10px] font-black text-white uppercase tracking-widest">LIVE IN 45 MINS</span>
                                <span className="text-[10px] font-black text-white/60 uppercase tracking-widest italic">REQUIRED FOR TRANSITION</span>
                            </div>
                        </div>
                    </div>
                    <button className="bg-white text-netflix-black px-12 py-5 rounded-3xl font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all transform hover:-translate-y-1">
                        SECURE MY SEAT
                    </button>
                </div>
            </div>
        </div>
    );
}
