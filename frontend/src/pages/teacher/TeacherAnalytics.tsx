import { useState } from 'react';
import {
    Activity,
    TrendingUp,
    Brain,
    Sparkles,
    History,
    ShieldCheck,
    BarChart3,
    ArrowUpRight,
} from 'lucide-react';

export default function TeacherAnalytics() {
    const [view, setView] = useState<'current' | 'historical'>('current');
    const predictiveStats = [
        { label: 'AVG GPA LIFT', val: '+1.4pts', icon: <TrendingUp className="w-5 h-5 text-emerald-500" /> },
        { label: 'EST. PASS RATE', val: '94%', icon: <Sparkles className="w-5 h-5 text-indigo-500" /> },
        { label: 'CURRICULUM COVERAGE', val: '68%', icon: <ShieldCheck className="w-5 h-5 text-amber-500" /> }
    ];

    return (
        <div className="space-y-12 pb-20 pt-10 px-4">
            {/* Header: Strategic Growth Hub */}
            <div className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-netflix-red -translate-y-8 translate-x-8">
                    <Activity className="w-64 h-64" />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div>
                        <div className="flex items-center gap-3 text-netflix-red mb-4">
                            <Brain className="w-6 h-6 animate-pulse" />
                            <span className="text-sm font-black uppercase tracking-[0.4em]">Strategic Growth Analytics</span>
                        </div>
                        <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-2">Classroom <span className="text-netflix-red">Intelligence</span></h1>
                        <p className="text-slate-500 text-xs font-black uppercase tracking-widest leading-relaxed">
                            GPA Quantification, Grade Suggestions, and Predictive Performance Audits.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setView(view === 'historical' ? 'current' : 'historical')}
                            className="netflix-button-secondary border-none bg-white/5 py-4 px-8 text-[10px] hover:bg-white/10"
                        >
                            {view === 'historical' ? 'BACK TO CURRENT DIAGNOSTIC' : 'VIEW HISTORICAL AUDIT'}
                        </button>
                        <button className="netflix-button-primary py-4 px-8 text-[10px] bg-netflix-red shadow-lg shadow-netflix-red/20">
                            GENERATE CLASS REMEDIATION
                        </button>
                    </div>
                </div>
            </div>

            {/* Predictive Intelligence Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {predictiveStats.map((stat, i) => (
                    <div key={i} className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-2xl flex items-center justify-between group hover:border-white/10 transition-all">
                        <div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{stat.label}</div>
                            <div className="text-4xl font-black text-white italic tracking-tighter">{stat.val}</div>
                        </div>
                        <div className="w-14 h-14 bg-black/40 rounded-2xl flex items-center justify-center border border-white/5 group-hover:scale-110 transition-all">
                            {stat.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Strategic Mastery Heatmap */}
            <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-1">Gap <span className="text-netflix-red">Quantification</span></h2>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Mastery percentage vs predicted final Grade outcome.</p>
                    </div>
                    <div className="flex bg-black/40 p-1.5 rounded-2xl border border-white/5">
                        {['JHS 2A', 'JHS 2B', 'GLOBAL'].map(v => (
                            <button key={v} className={`px-6 py-2 rounded-xl text-[10px] font-black transition-all uppercase tracking-widest ${v === 'JHS 2A' ? 'bg-white text-black shadow-xl' : 'text-slate-500 hover:text-white'}`}>
                                {v}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto hide-scrollbar">
                    <div className="min-w-[900px]">
                        <div className="grid grid-cols-[250px_repeat(5,1fr)_150px] gap-4 pb-8 border-b border-white/5 text-[9px] font-black text-slate-500 uppercase tracking-wider text-center">
                            <div className="text-left pl-6">Student Profiling</div>
                            <div>BASELINE GPA</div>
                            <div>LATEST GPA</div>
                            <div>LIFT</div>
                            <div>MASTERY INDEX</div>
                            <div>GAP COUNT</div>
                            <div>REC. GRADE</div>
                        </div>

                        <div className="space-y-4 mt-8">
                            {[
                                { name: 'KWABENA APPIAH', baseline: 2.1, latest: 3.5, lift: 1.4, mastery: 68, gaps: 4, rec: 'A1/B2' },
                                { name: 'AMA OSEI', baseline: 3.8, latest: 4.0, lift: 0.2, mastery: 95, gaps: 0, rec: 'A1' },
                                { name: 'ADDO MENSAH', baseline: 1.4, latest: 1.8, lift: 0.4, mastery: 28, gaps: 12, rec: 'C4/D7' },
                                { name: 'DOROTHY MENSAH', baseline: 2.9, latest: 3.4, lift: 0.5, mastery: 72, gaps: 3, rec: 'B2' }
                            ].map((row, i) => (
                                <div key={i} className="grid grid-cols-[250px_repeat(5,1fr)_150px] gap-4 items-center group bg-black/20 p-2 rounded-3xl border border-transparent hover:border-white/5 transition-all">
                                    <div className="flex items-center gap-4 pl-4 py-4">
                                        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center font-black text-netflix-red italic text-xs">
                                            {row.name.charAt(0)}
                                        </div>
                                        <div className="text-xs font-black text-slate-400 group-hover:text-white uppercase transition-colors italic truncate">{row.name}</div>
                                    </div>
                                    <div className="text-center font-black text-slate-500 italic">{row.baseline}</div>
                                    <div className="text-center font-black text-white italic">{row.latest}</div>
                                    <div className="text-center font-black text-emerald-400 italic">+{row.lift}</div>
                                    <div className="text-center">
                                        <div className="w-20 bg-white/5 h-1.5 rounded-full mx-auto relative overflow-hidden">
                                            <div className="absolute top-0 left-0 h-full bg-netflix-red" style={{ width: `${row.mastery}%` }}></div>
                                        </div>
                                        <div className="text-[8px] font-black text-white mt-1.5">{row.mastery}%</div>
                                    </div>
                                    <div className="text-center font-black text-amber-500 italic">{row.gaps} GAPS</div>
                                    <div className="text-center">
                                        <span className={`px-4 py-1.5 rounded-lg text-[10px] font-black tracking-widest ${row.rec.includes('A1') ? 'bg-emerald-500/20 text-emerald-400' : 'bg-netflix-red/20 text-netflix-red'}`}>
                                            {row.rec}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Growth Automation Panels */}
            <div className="grid lg:grid-cols-2 gap-12">
                {/* AI Quiz Builder (Mock UI) */}
                <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl space-y-10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 text-indigo-400 group-hover:scale-110 transition-transform">
                        <Sparkles className="w-32 h-32" />
                    </div>
                    <div>
                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-12 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400">
                                <Activity className="w-6 h-6" />
                            </div>
                            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">AI Quiz <span className="text-indigo-400">Builder</span></h2>
                        </div>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest pl-2">Generate assessments targeting identified class-wide gaps.</p>
                    </div>

                    <div className="bg-black/40 p-8 rounded-[2.5rem] border border-white/5 space-y-6">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                            <span className="text-slate-500">Target Gaps Found:</span>
                            <span className="text-indigo-400">Respiratory Systems, Sets</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 animate-pulse" style={{ width: '82%' }}></div>
                        </div>
                        <button className="w-full py-5 netflix-button-primary bg-indigo-600 text-white text-[10px] font-black tracking-widest rounded-2xl shadow-lg shadow-indigo-600/20 hover:scale-[1.02] transition-all">
                            AUTO-SYNC 15 PRACTICE CARDS
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                            <History className="w-6 h-6 text-slate-500 mb-2" />
                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Past Suggestions</div>
                        </div>
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                            <ArrowUpRight className="w-6 h-6 text-emerald-500 mb-2" />
                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Growth Predictor</div>
                        </div>
                    </div>
                </div>

                {/* Class Performance Audit */}
                <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl space-y-10">
                    <div>
                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-12 bg-netflix-red/10 rounded-2xl flex items-center justify-center text-netflix-red">
                                <BarChart3 className="w-6 h-6" />
                            </div>
                            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase px-2">Performance <span className="text-netflix-red">Audit</span></h2>
                        </div>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest pl-2">Real-time Readiness evaluation for upcoming exams.</p>
                    </div>

                    <div className="space-y-6">
                        {[
                            { label: 'BECE READINESS', val: 78, status: 'STABLE', color: 'bg-emerald-500' },
                            { label: 'STRENGTH (CORE)', val: 92, status: 'EXCELLENT', color: 'bg-indigo-500' },
                            { label: 'RISK ATTRITION', val: 12, status: 'LOW', color: 'bg-netflix-red' }
                        ].map((metric, i) => (
                            <div key={i} className="bg-black/20 p-8 rounded-[2rem] border border-white/5">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{metric.label}</span>
                                    <span className={`text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${metric.status === 'EXCELLENT' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-slate-400'}`}>
                                        {metric.status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                                        <div className={`h-full ${metric.color}`} style={{ width: `${metric.val}%` }}></div>
                                    </div>
                                    <span className="text-2xl font-black text-white italic tracking-tighter">{metric.val}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

