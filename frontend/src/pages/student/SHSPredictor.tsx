import { useNavigate } from 'react-router-dom';
import {
    Sparkles,
    Star,
    Brain,
    GraduationCap,
    School,
    TrendingUp,
    MapPin,
    Target,
    Search,
    Info,
    History
} from 'lucide-react';

export default function SHSPredictor() {
    const navigate = useNavigate();

    const schools = [
        { name: 'Mfantsipim School', category: 'Category A', probability: 92, status: 'HIGH PROBABILITY', location: 'Cape Coast', gender: 'Boys', boarding: '100%', cutoff: 6, trend: '+2%' },
        { name: 'Achimota School', category: 'Category A', probability: 85, status: 'SECURE', location: 'Accra', gender: 'Mixed', boarding: '95%', cutoff: 8, trend: 'Stable' },
        { name: 'Prempeh College', category: 'Category A', probability: 78, status: 'TRENDING UP', location: 'Kumasi', gender: 'Boys', boarding: '100%', cutoff: 7, trend: '+5%' },
        { name: 'Wesley Girls High', category: 'Category A', probability: 95, status: 'LOCKED IN', location: 'Cape Coast', gender: 'Girls', boarding: '100%', cutoff: 6, trend: 'Stable' }
    ];

    const courseFit = [
        { title: 'General Science', score: 94, breakdown: 'Elite Math/Science baseline matches top-tier STEM standards.' },
        { title: 'Business', score: 82, breakdown: 'Strong Social/English baseline. Math improvement required for 90%+' },
        { title: 'General Arts', score: 88, breakdown: 'Excellent English/Social scores. High fit for liberal arts tracks.' }
    ];

    const subjects = [
        { sub: 'Science', current: 'A1', min: 'B2', status: 'SAFE' },
        { sub: 'Math', current: 'B2', min: 'B2', status: 'BORDERLINE' },
        { sub: 'English', current: 'A1', min: 'C4', status: 'ELITE' },
        { sub: 'Social', current: 'A1', min: 'B3', status: 'SAFE' }
    ];

    return (
        <div className="space-y-12 pb-20">
            {/* Immersive Header */}
            <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-netflix-red -translate-y-8 translate-x-8">
                    <GraduationCap className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 text-netflix-red mb-4">
                        <Sparkles className="w-6 h-6 animate-pulse" />
                        <span className="text-sm font-black uppercase tracking-[0.4em]">Success Strategic Engine</span>
                    </div>
                    <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase mb-4 leading-none">SHS <span className="text-netflix-red">Predictor</span></h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest leading-relaxed max-w-2xl italic">
                        Real-time placement simulations driven by historical BECE admission standards, current performance trajectory, and school-specific residency capacities.
                    </p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12 px-4">
                <div className="lg:col-span-2 space-y-12">
                    {/* Placement Forecast Grid */}
                    <div className="bg-black/40 p-12 rounded-[4rem] border border-white/5 shadow-2xl">
                        <div className="flex justify-between items-center mb-12 border-b border-white/5 pb-8">
                            <div>
                                <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-1">Placement <span className="text-netflix-red">Forecast</span></h2>
                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Matched with current academic aggregate</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="px-4 py-2 bg-netflix-red/20 text-netflix-red rounded-xl text-[10px] font-black tracking-widest uppercase border border-netflix-red/20">Live Sync</div>
                                <Search className="w-5 h-5 text-slate-500 hover:text-white cursor-pointer transition-colors" />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-10">
                            {schools.map((school, i) => (
                                <div key={i} className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 group hover:border-white/20 transition-all relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
                                        <School className="w-24 h-24" />
                                    </div>
                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-6">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{school.category}</span>
                                                    <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                                                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{school.gender}</span>
                                                </div>
                                                <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter leading-none">{school.name}</h3>
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-center gap-1 text-netflix-red">
                                                    {[...Array(5)].map((_, j) => (
                                                        <Star key={j} className={`w-3 h-3 ${j < 4 ? 'fill-current' : 'opacity-20'}`} />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 mb-8">
                                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Boarding Cap.</div>
                                                <div className="text-sm font-black text-white italic">{school.boarding}</div>
                                            </div>
                                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Avg. Cutoff</div>
                                                <div className="text-sm font-black text-white italic">Agg. {school.cutoff}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-end justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 text-xs font-black text-slate-400 mb-2 italic">
                                                    <MapPin className="w-3 h-3 text-netflix-red" /> {school.location}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[8px] font-black text-netflix-red uppercase tracking-widest">{school.status}</span>
                                                    <span className="text-[8px] font-black text-emerald-500 uppercase italic tracking-widest">{school.trend}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-5xl font-black text-white italic tracking-tighter leading-none mb-1">{school.probability}<span className="text-xs text-netflix-red">%</span></div>
                                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Placement Match</div>
                                            </div>
                                        </div>
                                        <div className="mt-8 h-2 w-full bg-black/40 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-netflix-red/50 to-netflix-red shadow-[0_0_15px_rgba(229,9,20,0.5)]" style={{ width: `${school.probability}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Programme Alignment Analysis */}
                    <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-5 text-indigo-500 rotate-12">
                            <Target className="w-64 h-64" />
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-2">Programme <span className="text-indigo-400">Alignment</span></h2>
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-12 italic">Strategic fit for SHS Academic Tracks based on your mastery clusters.</p>

                            <div className="grid md:grid-cols-3 gap-8">
                                {courseFit.map((course, i) => (
                                    <div key={i} className="bg-black/40 p-8 rounded-[3rem] border border-white/5 space-y-6 hover:border-indigo-500/30 transition-all group">
                                        <div className="flex justify-between items-start">
                                            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                                                <Target className="w-6 h-6" />
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-black text-white italic tracking-tighter">{course.score}%</div>
                                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">FIT SCORE</div>
                                            </div>
                                        </div>
                                        <div className="h-24">
                                            <h4 className="text-xl font-black text-white italic uppercase tracking-tighter mb-2 leading-none">{course.title}</h4>
                                            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed italic">{course.breakdown}</p>
                                        </div>
                                        <button className="w-full py-4 bg-white/5 text-[9px] font-black text-slate-400 rounded-xl uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all">VIEW TRACK REQS</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Audit & Simulations */}
                <div className="space-y-10">
                    <div className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 shadow-2xl">
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                            <Info className="w-3 h-3 text-netflix-red" /> Performance Baseline
                        </h3>
                        <div className="space-y-8">
                            {subjects.map((audit, i) => (
                                <div key={i} className="flex justify-between items-center group cursor-help">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-2 h-2 rounded-full ${audit.status === 'SAFE' ? 'bg-emerald-500' : audit.status === 'ELITE' ? 'bg-netflix-red shadow-[0_0_10px_rgba(229,9,20,0.5)]' : 'bg-amber-500'}`}></div>
                                        <div>
                                            <div className="text-xs font-black text-white uppercase tracking-widest">{audit.sub}</div>
                                            <div className="text-[8px] font-black text-slate-600 uppercase italic">Target: {audit.min}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`text-2xl font-black italic tracking-tighter ${audit.status === 'SAFE' ? 'text-emerald-400' : audit.status === 'ELITE' ? 'text-netflix-red' : 'text-amber-400'}`}>{audit.current}</div>
                                        <div className="text-[8px] font-black text-slate-700 uppercase tracking-widest leading-none">{audit.status}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Interactive Scenario Builder */}
                        <div
                            onClick={() => navigate('/student/optimizer')}
                            className="mt-16 bg-indigo-600 p-8 rounded-[3rem] shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all cursor-pointer"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-20 -rotate-12 translate-x-4">
                                <Sparkles className="w-24 h-24 text-white" />
                            </div>
                            <div className="relative z-10">
                                <h4 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-2 leading-none">Scenario <br /> Simulator</h4>
                                <p className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-8">Test grade impact on matches</p>
                                <div className="space-y-5">
                                    <div className="flex justify-between text-[10px] font-black text-white/70 uppercase">
                                        <span>Science A1</span>
                                        <span className="text-white">+4.2% Strength</span>
                                    </div>
                                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                        <div className="w-[85%] h-full bg-white shadow-[0_0_15px_white]"></div>
                                    </div>
                                </div>
                                <button className="mt-10 w-full py-5 bg-white text-indigo-600 rounded-2xl text-[12px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-black hover:text-white transition-all italic">OPEN FULL SIMULATOR</button>
                            </div>
                        </div>

                        {/* Strategy Call to Action */}
                        <div className="mt-10 bg-black/40 p-8 rounded-[2.5rem] border border-white/5 group hover:border-netflix-red transition-all cursor-pointer">
                            <div className="flex items-center gap-4 mb-6">
                                <Brain className="w-10 h-10 text-netflix-red transition-transform group-hover:scale-110" />
                                <h4 className="text-lg font-black text-white italic uppercase tracking-tighter leading-tight">AI Strategy <br /> Coach</h4>
                            </div>
                            <p className="text-[10px] text-slate-500 font-bold leading-relaxed uppercase tracking-widest italic mb-8">
                                Upgrade Mathematics to <span className="text-white">A1</span> to secure <span className="text-white underline decoration-netflix-red decoration-2">PREMPEH COLLEGE</span> as a 95% Match.
                            </p>
                            <button
                                onClick={() => navigate('/student/learn')}
                                className="w-full py-4 bg-white/5 border border-white/5 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl group-hover:bg-netflix-red group-hover:text-white group-hover:border-netflix-red transition-all"
                            >
                                OPTIMIZE NOW
                            </button>
                        </div>
                    </div>

                    <div className="bg-netflix-gray p-8 rounded-[3rem] border border-white/5">
                        <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-8 flex items-center gap-2">
                            <History className="w-4 h-4" /> Aggregate Tendency
                        </h4>
                        <div className="space-y-6">
                            {[
                                { school: 'Mfantispim', range: '06-08', trend: 'down' },
                                { school: 'Achimota', range: '07-10', trend: 'stable' },
                                { school: 'Wesley Girls', range: '06-07', trend: 'stable' }
                            ].map((h, j) => (
                                <div key={j} className="flex justify-between items-center text-[11px] font-black uppercase tracking-tighter">
                                    <span className="text-slate-400 italic">{h.school}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-white font-mono">{h.range}</span>
                                        <TrendingUp className={`w-3 h-3 ${h.trend === 'down' ? 'text-emerald-500' : 'text-slate-700'}`} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
