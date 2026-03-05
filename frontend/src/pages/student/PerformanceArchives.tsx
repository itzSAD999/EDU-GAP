import { useState, useEffect } from 'react';
import {
    History,
    ChevronLeft,
    ChevronRight,
    Trophy,
    Target,
    Activity,
    Calendar,
    Search,
    Filter,
    Download,
    Eye,
    EyeOff,
    TrendingUp
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PerformanceArchives() {
    const navigate = useNavigate();
    const [showNames, setShowNames] = useState(false);

    const [leaderboard, setLeaderboard] = useState([
        { rank: 1, name: 'Ama Osei', points: 12450, shield: 'GOLD', identity: 'AMA OSEI', weekly: 0 },
        { rank: 2, name: 'Anonymous Falcon', points: 11820, shield: 'SILVER', identity: 'KWABENA A.', weekly: 0 },
        { rank: 3, name: 'Silent Scholar', points: 10900, shield: 'BRONZE', identity: 'ADDO M.', weekly: 0 },
        { rank: 4, name: 'YOUR RANK', points: 10250, shield: 'ELITE', identity: 'YOU', self: true, weekly: 0 }
    ]);

    useEffect(() => {
        setLeaderboard(prev => prev.map(student => ({
            ...student,
            weekly: Math.floor(Math.random() * 500)
        })));
    }, []);

    const pastResults = [
        {
            id: 1,
            title: "Integrated Science: Cell Biology",
            date: "2024-03-01",
            score: 92,
            type: "Mastery Quiz",
            status: "Mastered",
            xp: "+850 XP"
        },
        {
            id: 2,
            title: "Mathematics: Sets & Operations",
            date: "2024-02-28",
            score: 75,
            type: "Practice Session",
            status: "Developing",
            xp: "+420 XP"
        },
        {
            id: 3,
            title: "English: Tense & Structure",
            date: "2024-02-25",
            score: 45,
            type: "Diagnostic",
            status: "Critical Gap",
            xp: "+120 XP"
        }
    ];

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 space-y-12 pb-32">
            {/* Header */}
            <div className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 -translate-y-8 translate-x-8">
                    <History className="w-64 h-64 text-white" />
                </div>
                <div className="relative z-10">
                    <button
                        onClick={() => navigate('/student/learn')}
                        className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.2em] mb-6"
                    >
                        <ChevronLeft className="w-4 h-4" /> Back to Base
                    </button>
                    <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-2">Performance <span className="text-netflix-red">Archives</span></h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Chronological vault of all diagnostic and mastery sessions.</p>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'TOTAL SESSIONS', val: '24', icon: <Activity className="w-5 h-5 text-indigo-400" /> },
                    { label: 'NATIONAL RANK', val: 'TOP 15%', icon: <Target className="w-5 h-5 text-emerald-400" /> },
                    { label: 'PROJECTED GPA', val: '3.6', icon: <TrendingUp className="w-5 h-5 text-amber-500" /> },
                    { label: 'CLASS POSITION', val: '4th', icon: <Trophy className="w-5 h-5 text-netflix-red" /> }
                ].map((s, i) => (
                    <div key={i} className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-xl flex items-center justify-between group hover:border-white/10 transition-all">
                        <div>
                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-2">{s.label}</div>
                            <div className="text-3xl font-black text-white italic tabular-nums">{s.val}</div>
                        </div>
                        <div className="w-12 h-12 bg-black/40 rounded-xl flex items-center justify-center border border-white/5 group-hover:scale-110 transition-all">
                            {s.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div className="flex gap-4 p-1.5 bg-black/40 rounded-2xl border border-white/5 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="SEARCH SESSIONS..."
                                className="w-full bg-transparent border-none text-[10px] font-black uppercase tracking-widest pl-10 pr-4 py-2 text-white placeholder:text-slate-600 focus:ring-0"
                            />
                        </div>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all">
                            <Filter className="w-4 h-4" /> Filter
                        </button>
                        <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all">
                            <Download className="w-4 h-4" /> Export
                        </button>
                    </div>
                </div>

                <div className="space-y-4">
                    {pastResults.map((res) => (
                        <div
                            key={res.id}
                            className="bg-black/20 p-8 rounded-[2.5rem] border border-transparent hover:border-white/10 hover:bg-black/40 transition-all group flex flex-col md:flex-row justify-between items-center gap-8"
                        >
                            <div className="flex items-center gap-6 text-center md:text-left">
                                <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center font-black text-xl italic shadow-2xl ${res.status === 'Mastered' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                    res.status === 'Developing' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' :
                                        'bg-netflix-red/10 text-netflix-red border border-netflix-red/20'
                                    }`}>
                                    {res.score}%
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-white italic uppercase tracking-tighter mb-1">{res.title}</h3>
                                    <div className="flex items-center justify-center md:justify-start gap-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {res.date}</span>
                                        <span className="w-1 h-1 bg-white/10 rounded-full"></span>
                                        <span>{res.type}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-10">
                                <div className="text-center md:text-right">
                                    <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">XP Gain</div>
                                    <div className="text-xl font-black text-amber-500 italic uppercase">{res.xp}</div>
                                </div>
                                <button className="p-4 bg-white/5 hover:bg-netflix-red hover:text-white rounded-2xl text-slate-500 transition-all hover:scale-110 active:scale-90">
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Competitive Leaderboard (Anonymized) */}
                <div className="mt-20 border-t border-white/5 pt-12">
                    <div className="flex justify-between items-center mb-10">
                        <div>
                            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Competitive <span className="text-netflix-red">Standing</span></h2>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Classroom & National ranking (Pseudonyms enabled).</p>
                        </div>
                        <button
                            onClick={() => setShowNames(!showNames)}
                            className="flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all border border-white/5"
                        >
                            {showNames ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            {showNames ? 'HIDE REAL NAMES' : 'REVEAL MY IDENTITY'}
                        </button>
                    </div>

                    <div className="space-y-4">
                        {leaderboard.map((student, i) => (
                            <div key={i} className={`flex items-center justify-between p-6 rounded-3xl border ${student.self ? 'bg-netflix-red/10 border-netflix-red/30 shadow-2xl shadow-netflix-red/10' : 'bg-black/20 border-white/5'}`}>
                                <div className="flex items-center gap-8">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black italic text-xl ${student.rank === 1 ? 'bg-amber-500 text-black' : student.rank === 2 ? 'bg-slate-300 text-black' : student.rank === 3 ? 'bg-amber-700 text-white' : 'bg-white/5 text-slate-400'}`}>
                                        #{student.rank}
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-[10px] font-black italic text-netflix-red">
                                            {student.shield.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-xs font-black text-white uppercase tracking-tighter italic">{showNames || student.self ? student.identity : student.name}</div>
                                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{student.shield} LEAGUE • {student.rank < 5 ? 'CLIMBING' : 'STABLE'}</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs font-black text-white tabular-nums tracking-tighter italic">{student.points.toLocaleString()} XP</div>
                                    <div className="text-[8px] font-black text-emerald-500 uppercase tracking-widest mt-1">+{student.weekly} THIS WEEK</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <button className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-[0.4em] transition-colors pb-2 border-b-2 border-transparent hover:border-netflix-red">
                        Load More Archives
                    </button>
                </div>
            </div>
        </div>
    );
}
