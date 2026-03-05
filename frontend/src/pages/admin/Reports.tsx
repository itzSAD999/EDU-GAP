import {
    Users,
    ShieldCheck,
    Globe,
    Activity,
    ChevronRight,
    Zap,
    Search,
    BookOpen,
    Filter
} from 'lucide-react';

export default function Reports() {
    const performanceMetrics = [
        { label: 'Avg Literacy Level', value: '72%', trend: '+4.2%', color: 'text-emerald-500', icon: <BookOpen className="w-5 h-5" /> },
        { label: 'Avg Numeracy Level', value: '58%', trend: '-1.5%', color: 'text-netflix-red', icon: <Activity className="w-5 h-5" /> },
        { label: 'Transition Readiness', value: '84%', trend: '+8.1%', color: 'text-indigo-400', icon: <ShieldCheck className="w-5 h-5" /> },
        { label: 'Gap Remediation Rate', value: '91%', trend: '+12%', color: 'text-amber-500', icon: <Zap className="w-5 h-5" /> }
    ];

    const schoolPerformance = [
        { name: 'Accra Academy', district: 'Greater Accra', mastery: 88, atRisk: 12, growth: '+5.2%', status: 'Leading' },
        { name: 'Wesley Girls', district: 'Central', mastery: 94, atRisk: 4, growth: '+2.1%', status: 'Elite' },
        { name: 'Prempeh College', district: 'Ashanti', mastery: 85, atRisk: 18, growth: '+6.4%', status: 'Active' },
        { name: 'Tamale SHS', district: 'Northern', mastery: 68, atRisk: 32, growth: '+1.8%', status: 'Priority' },
        { name: 'Voinjama TVET', district: 'Regional', mastery: 72, atRisk: 24, growth: '+9.5%', status: 'Growing' }
    ];

    return (
        <div className="space-y-12 pb-20 max-w-7xl mx-auto">
            {/* National Strategic Header */}
            <div className="relative h-[300px] rounded-[3rem] overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/80 to-transparent z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-[2000ms]"
                    alt="Institutional Data"
                />
                <div className="absolute inset-0 z-20 p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 text-netflix-red mb-4">
                        <Globe className="w-6 h-6 animate-pulse" />
                        <span className="text-sm font-black uppercase tracking-[0.4em]">Strategic Success Engine</span>
                    </div>
                    <h1 className="text-5xl font-black text-white uppercase tracking-tighter mb-4 leading-none">School Performance Hub</h1>
                    <p className="text-xl text-slate-400 max-w-2xl font-medium">
                        Empowering JHS/SHS/TVET educators to identify <span className="text-white font-black underline decoration-netflix-red">remediation gaps</span> and monitor persistent learner profiles across the nation.
                    </p>
                </div>
            </div>

            {/* Strategic KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {performanceMetrics.map((kpi, i) => (
                    <div key={i} className="netflix-card p-10 border-white/5 relative group overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5 translate-x-4 -translate-y-4 group-hover:opacity-10 transition-opacity">
                            {kpi.icon}
                        </div>
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-white/5 rounded-xl text-slate-400 group-hover:bg-netflix-red group-hover:text-white transition-all">
                                {kpi.icon}
                            </div>
                            <span className={`text-[10px] font-black ${kpi.color} bg-black/40 px-3 py-1 rounded-full border border-white/5`}>
                                {kpi.trend}
                            </span>
                        </div>
                        <div className="text-4xl font-black text-white mb-2 tracking-tighter">{kpi.value}</div>
                        <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{kpi.label}</div>
                    </div>
                ))}
            </div>

            {/* Regional Analysis Center */}
            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                    <div className="netflix-card p-12 border-white/5">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 mb-12">
                            <div>
                                <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-1 italic">Institutional Mastery Gap</h2>
                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Cross-regional subtopic heatmap</p>
                            </div>
                            <div className="flex bg-black/40 p-1.5 rounded-2xl border border-white/5 shadow-2xl">
                                <Search className="w-4 h-4 text-slate-600 ml-4 my-auto" />
                                <input
                                    type="text"
                                    placeholder="Filter by school or district..."
                                    className="bg-transparent border-none focus:ring-0 text-xs font-black text-white placeholder:text-slate-700 w-64"
                                />
                                <button className="bg-netflix-red text-white p-2 px-6 rounded-xl text-[10px] font-black uppercase transition-all shadow-lg hover:-translate-y-1">
                                    Search
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-white/5 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                                        <th className="pb-8 pl-4">Institution Name</th>
                                        <th className="pb-8">Regional District</th>
                                        <th className="pb-8 text-center">Mastery Index</th>
                                        <th className="pb-8 text-center">Growth</th>
                                        <th className="pb-8 pr-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="text-white">
                                    {schoolPerformance.map((school, i) => (
                                        <tr key={i} className="group hover:bg-white/5 transition-all">
                                            <td className="py-8 pl-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center font-black text-sm text-indigo-400">
                                                        {school.name[0]}
                                                    </div>
                                                    <div>
                                                        <div className="font-black text-md uppercase leading-none mb-1">{school.name}</div>
                                                        <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">{school.status} Institution</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-8">
                                                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                                    <Globe className="w-3 h-3" /> {school.district}
                                                </div>
                                            </td>
                                            <td className="py-8">
                                                <div className="flex flex-col items-center gap-2">
                                                    <div className="w-32 bg-white/5 h-1.5 rounded-full overflow-hidden">
                                                        <div
                                                            className={`h-full rounded-full transition-all duration-1000 ${school.mastery > 85 ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]'}`}
                                                            style={{ width: `${school.mastery}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-[10px] font-black">{school.mastery}%</span>
                                                </div>
                                            </td>
                                            <td className="py-8 text-center">
                                                <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                                    {school.growth}
                                                </span>
                                            </td>
                                            <td className="py-8 pr-4 text-right">
                                                <button className="p-3 bg-white/5 rounded-xl text-slate-500 hover:text-white hover:bg-netflix-red transition-all scale-100 active:scale-95 group-hover:scale-110">
                                                    <ChevronRight className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="space-y-12">
                    {/* Persistent Profile Stats */}
                    <div className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 shadow-2xl space-y-10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 text-indigo-400 translate-x-6 -translate-y-6 group-hover:scale-110 transition-transform">
                            <Users className="w-32 h-32" />
                        </div>
                        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 text-netflix-red" /> At-Risk Identification
                        </h3>
                        <div className="space-y-6 relative z-10">
                            <div className="flex justify-between items-end mb-4">
                                <div>
                                    <div className="text-4xl font-black text-white tracking-tighter">1,204</div>
                                    <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Students Needing Remediation</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-md font-black text-netflix-red">14.1%</div>
                                    <div className="text-[8px] font-black text-slate-700 uppercase">National Avg</div>
                                </div>
                            </div>
                            <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-netflix-red h-full w-[14%]" style={{ boxShadow: '0 0 15px rgba(229,9,20,0.4)' }}></div>
                            </div>
                            <p className="text-[10px] font-medium text-slate-500 leading-relaxed italic">
                                Most critical gaps identified in <span className="text-white font-black underline">JHS Transition Numeracy</span> across Western Region.
                            </p>
                            <button className="w-full py-5 bg-white text-black rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-netflix-red hover:text-white transition-all shadow-xl">
                                Generate Remediation Directives
                            </button>
                        </div>
                    </div>

                    {/* Regional Literacy Analytics */}
                    <div className="netflix-card p-10 border-white/5 space-y-10 group">
                        <div className="flex justify-between items-center">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest">Regional Literacy Map</h3>
                            <button className="text-slate-600 hover:text-white transition-colors">
                                <Filter className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="space-y-8">
                            {[
                                { reg: 'Greater Accra', val: 92, status: 'Elite' },
                                { reg: 'Ashanti', val: 84, status: 'Active' },
                                { reg: 'Central', val: 78, status: 'Developing' },
                                { reg: 'Northern', val: 62, status: 'Priority' }
                            ].map((r, i) => (
                                <div key={i} className="group/item">
                                    <div className="flex justify-between items-center mb-3 text-white">
                                        <span className="text-[10px] font-black uppercase tracking-tight group-hover/item:text-indigo-400 transition-colors">{r.reg}</span>
                                        <span className={`text-[8px] font-black uppercase tracking-widest ${r.val > 90 ? 'text-emerald-500' : 'text-slate-500'}`}>{r.status}</span>
                                    </div>
                                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-indigo-600 group-hover/item:bg-white transition-all duration-[1500ms]"
                                            style={{ width: `${r.val}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="pt-6 border-t border-white/5">
                            <button className="w-full py-4 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-2xl font-black text-[9px] uppercase tracking-[0.3em] hover:bg-indigo-600 hover:text-white transition-all">
                                Download Regional Report (.PDF)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
