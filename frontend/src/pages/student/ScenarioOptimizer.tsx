import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Sparkles,
    Brain,
    ArrowLeft,
    Target,
    Zap,
    Trophy,
    TrendingUp,
    Activity,
    Info
} from 'lucide-react';

type Grade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export default function ScenarioOptimizer() {
    const navigate = useNavigate();

    const [grades, setGrades] = useState<Record<string, Grade>>({
        'Mathematics': 2,
        'English': 1,
        'Science': 1,
        'Social': 1,
        'Pre-Tech': 2,
        'RME': 1
    });

    const subjects = [
        { id: 'Mathematics', label: 'Mathematics', icon: <Target className="w-4 h-4" /> },
        { id: 'English', label: 'English', icon: <TrendingUp className="w-4 h-4" /> },
        { id: 'Science', label: 'Integrated Science', icon: <Brain className="w-4 h-4" /> },
        { id: 'Social', label: 'Social Studies', icon: <Zap className="w-4 h-4" /> }
    ];

    const aggregate = useMemo(() => {
        const values = Object.values(grades).sort((a, b) => a - b);
        return values.slice(0, 6).reduce((acc, val) => acc + val, 0);
    }, [grades]);

    const handleGradeChange = (subject: string, value: Grade) => {
        setGrades(prev => ({ ...prev, [subject]: value }));
    };

    const schools = useMemo(() => {
        const baseSchools = [
            { name: 'Mfantsipim School', category: 'Category A', baseCutoff: 6, gender: 'Boys', location: 'Cape Coast' },
            { name: 'Achimota School', category: 'Category A', baseCutoff: 8, gender: 'Mixed', location: 'Accra' },
            { name: 'Prempeh College', category: 'Category A', baseCutoff: 7, gender: 'Boys', location: 'Kumasi' },
            { name: 'Wesley Girls High', category: 'Category A', baseCutoff: 6, gender: 'Girls', location: 'Cape Coast' },
            { name: 'Legon PRESEC', category: 'Category A', baseCutoff: 6, gender: 'Boys', location: 'Accra' },
            { name: 'St. Augustines', category: 'Category A', baseCutoff: 7, gender: 'Boys', location: 'Cape Coast' }
        ];

        return baseSchools.map(school => {
            let probability = 0;
            const diff = aggregate - school.baseCutoff;

            if (diff <= 0) {
                probability = Math.min(98, 90 + Math.abs(diff) * 2);
            } else if (diff <= 3) {
                probability = 75 - (diff * 10);
            } else {
                probability = Math.max(5, 40 - (diff * 5));
            }

            let status = 'LOW MATCH';
            if (probability >= 90) status = 'LOCKED IN';
            else if (probability >= 75) status = 'HIGH PROBABILITY';
            else if (probability >= 50) status = 'COMPETITIVE';
            else if (probability >= 30) status = 'REACH';

            return { ...school, probability: Math.round(probability), status };
        });
    }, [aggregate]);

    return (
        <div className="space-y-12 pb-20 p-8 pt-24 bg-[#0a0a0a] min-h-screen text-white">
            <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-indigo-500 -translate-y-8 translate-x-8 group-hover:scale-110 transition-transform duration-1000">
                    <Sparkles className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                    <button
                        onClick={() => navigate('/student/predictor')}
                        className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-8 text-[10px] font-black uppercase tracking-widest group/back"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover/back:-translate-x-1 transition-transform" /> Back to Predictor
                    </button>
                    <div className="flex items-center gap-3 text-indigo-400 mb-4">
                        <Target className="w-6 h-6 animate-pulse" />
                        <span className="text-sm font-black uppercase tracking-[0.4em]">Scenario Simulator</span>
                    </div>
                    <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase mb-2">Scenario <span className="text-indigo-400">Optimizer</span></h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest leading-relaxed max-w-xl italic">
                        Adjust your simulated BECE grades to visualize the real-time impact on high-tier school placement probabilities.
                    </p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-10">
                    <div className="bg-black/40 p-12 rounded-[4rem] border border-white/5 shadow-2xl">
                        <div className="flex justify-between items-center mb-12 border-b border-white/5 pb-8">
                            <div>
                                <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-1">Grade <span className="text-indigo-400">Sliders</span></h2>
                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Simulated BECE Performance</p>
                            </div>
                            <div className="text-right">
                                <div className="text-5xl font-black text-white italic tracking-tighter leading-none mb-1">
                                    {aggregate}
                                </div>
                                <div className="text-[8px] font-black text-indigo-400 uppercase tracking-widest leading-none">Simulated Aggregate</div>
                            </div>
                        </div>

                        <div className="grid gap-10">
                            {subjects.map((sub) => (
                                <div key={sub.id} className="space-y-6">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400">
                                                {sub.icon}
                                            </div>
                                            <span className="text-sm font-black text-white uppercase tracking-widest">{sub.label}</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className={`text-3xl font-black italic ${grades[sub.id] === 1 ? 'text-netflix-red underline' : 'text-white'}`}>
                                                {grades[sub.id]}
                                            </span>
                                        </div>
                                    </div>
                                    <input
                                        type="range"
                                        min="1"
                                        max="9"
                                        step="1"
                                        value={grades[sub.id]}
                                        onChange={(e) => handleGradeChange(sub.id, parseInt(e.target.value) as Grade)}
                                        className="w-full h-2 bg-white/5 rounded-lg appearance-none cursor-pointer accent-netflix-red transition-all hover:bg-white/10"
                                    />
                                    <div className="flex justify-between px-1 text-[8px] font-black text-slate-600 uppercase tracking-widest">
                                        <span>Highest (1)</span>
                                        <span>Lowest (9)</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-12 opacity-5 text-indigo-400">
                            <Brain className="w-48 h-48" />
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-8">Simulation <span className="text-indigo-400">Insights</span></h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="bg-black/40 p-8 rounded-[3rem] border border-white/5">
                                    <Trophy className="w-8 h-8 text-amber-500 mb-4" />
                                    <h4 className="text-lg font-black text-white uppercase tracking-tighter mb-2 italic">Placement Tier</h4>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed italic">
                                        With an aggregate of {aggregate}, you are eligible for <span className="text-white">Category A</span> schools.
                                    </p>
                                </div>
                                <div className="bg-black/40 p-8 rounded-[3rem] border border-white/5 border-netflix-red/20 bg-netflix-red/5">
                                    <Sparkles className="w-8 h-8 text-netflix-red mb-4" />
                                    <h4 className="text-lg font-black text-white uppercase tracking-tighter mb-2 italic">Elite Target</h4>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed italic">
                                        Matching strength for top schools increases as you approach aggregate 6.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 h-full shadow-2xl">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3">
                                <Activity className="w-4 h-4 text-netflix-red" /> Live Forecast
                            </h3>
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        </div>

                        <div className="space-y-6">
                            {schools.map((school, i) => (
                                <div key={i} className={`p-8 rounded-[2.5rem] border border-white/5 transition-all relative overflow-hidden group ${school.probability >= 75 ? 'bg-indigo-600/10 border-indigo-500/30' : 'bg-black/40'}`}>
                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-6">
                                            <div>
                                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1 italic">{school.category}</div>
                                                <h4 className="text-xl font-black text-white italic uppercase tracking-tighter group-hover:text-indigo-400 transition-colors">{school.name}</h4>
                                            </div>
                                            <div className="text-right">
                                                <div className={`text-3xl font-black italic tracking-tighter ${school.probability >= 80 ? 'text-emerald-400' : school.probability >= 50 ? 'text-indigo-400' : 'text-netflix-red'}`}>
                                                    {school.probability}%
                                                </div>
                                            </div>
                                        </div>

                                        <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden mb-4">
                                            <div
                                                className={`h-full transition-all duration-700 ${school.probability >= 80 ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : school.probability >= 50 ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-netflix-red shadow-[0_0_10px_rgba(229,9,20,0.5)]'}`}
                                                style={{ width: `${school.probability}%` }}
                                            ></div>
                                        </div>

                                        <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-[0.2em]">
                                            <span className="text-slate-600 italic">{school.location}</span>
                                            <span className={school.probability >= 75 ? 'text-indigo-400' : 'text-slate-400'}>{school.status}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 bg-black/60 p-8 rounded-[2.5rem] border border-white/5">
                            <div className="flex items-center gap-3 text-slate-400 mb-4">
                                <Info className="w-4 h-4" />
                                <span className="text-[8px] font-black uppercase tracking-widest">Simulation Disclaimer</span>
                            </div>
                            <p className="text-[10px] text-slate-600 font-bold leading-relaxed uppercase tracking-tighter italic">
                                Results are based on historical Category A cutoffs. Real results may vary based on national candidate performance and CSSPS quotas.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
