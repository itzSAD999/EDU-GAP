import { useState } from 'react';
import { Trophy, MapPin, TrendingUp, Medal, Crown, ChevronRight, Zap } from 'lucide-react';

const subjects = ['Overall', 'Science', 'Mathematics', 'English', 'Social Studies'];

const leaderboardData: Record<string, { rank: number; name: string; school: string; score: number; grade: string; district: string; you?: boolean }[]> = {
    Overall: [
        { rank: 1, name: 'Abena Osei', school: 'Achimota SHS', score: 98.4, grade: 'A1', district: 'Greater Accra' },
        { rank: 2, name: 'Kwame Asante', school: 'Prempeh College', score: 97.1, grade: 'A1', district: 'Ashanti Region' },
        { rank: 3, name: 'Efua Mensah', school: 'Wesley Girls', score: 96.8, grade: 'A1', district: 'Central Region' },
        { rank: 4, name: 'Osmond Kwame', school: 'Lincoln High', score: 96.2, grade: 'A1', district: 'Volta Region', you: true },
        { rank: 5, name: 'Ama Donkor', school: 'St. Louis SHS', score: 95.7, grade: 'A1', district: 'Eastern Region' },
        { rank: 6, name: 'Kofi Boateng', school: 'GUSS', score: 94.9, grade: 'A1', district: 'Greater Accra' },
        { rank: 7, name: 'Akua Frimpong', score: 94.2, grade: 'A1', school: 'Holy Child', district: 'Central Region' },
        { rank: 8, name: 'Yaw Darko', score: 93.6, grade: 'A1', school: 'Mfantsipim', district: 'Central Region' },
        { rank: 9, name: 'Adwoa Sarpong', score: 92.8, grade: 'A1', school: 'Opoku Ware', district: 'Ashanti Region' },
        { rank: 10, name: 'Kwesi Annan', score: 91.5, grade: 'A2', school: 'Labone SHS', district: 'Greater Accra' },
    ],
    Science: [
        { rank: 1, name: 'Kwame Asante', school: 'Prempeh College', score: 99.2, grade: 'A1', district: 'Ashanti Region' },
        { rank: 2, name: 'Osmond Kwame', school: 'Lincoln High', score: 96.5, grade: 'A1', district: 'Volta Region', you: true },
        { rank: 3, name: 'Abena Osei', school: 'Achimota SHS', score: 95.8, grade: 'A1', district: 'Greater Accra' },
        { rank: 4, name: 'Kofi Boateng', school: 'GUSS', score: 94.1, grade: 'A1', district: 'Greater Accra' },
        { rank: 5, name: 'Ama Donkor', school: 'St. Louis SHS', score: 93.7, grade: 'A1', district: 'Eastern Region' },
        { rank: 6, name: 'Efua Mensah', school: 'Wesley Girls', score: 92.4, grade: 'A1', district: 'Central Region' },
        { rank: 7, name: 'Yaw Darko', score: 91.0, grade: 'A1', school: 'Mfantsipim', district: 'Central Region' },
        { rank: 8, name: 'Akua Frimpong', score: 90.3, grade: 'A2', school: 'Holy Child', district: 'Central Region' },
        { rank: 9, name: 'Adwoa Sarpong', score: 88.9, grade: 'A2', school: 'Opoku Ware', district: 'Ashanti Region' },
        { rank: 10, name: 'Kwesi Annan', score: 87.4, grade: 'B2', school: 'Labone SHS', district: 'Greater Accra' },
    ],
    Mathematics: [
        { rank: 1, name: 'Abena Osei', school: 'Achimota SHS', score: 100, grade: 'A1', district: 'Greater Accra' },
        { rank: 2, name: 'Kofi Boateng', school: 'GUSS', score: 98.7, grade: 'A1', district: 'Greater Accra' },
        { rank: 3, name: 'Kwame Asante', school: 'Prempeh College', score: 97.3, grade: 'A1', district: 'Ashanti Region' },
        { rank: 4, name: 'Yaw Darko', score: 96.1, grade: 'A1', school: 'Mfantsipim', district: 'Central Region' },
        { rank: 5, name: 'Osmond Kwame', school: 'Lincoln High', score: 96.0, grade: 'A1', district: 'Volta Region', you: true },
        { rank: 6, name: 'Kwesi Annan', score: 95.2, grade: 'A1', school: 'Labone SHS', district: 'Greater Accra' },
        { rank: 7, name: 'Ama Donkor', school: 'St. Louis SHS', score: 93.4, grade: 'A1', district: 'Eastern Region' },
        { rank: 8, name: 'Efua Mensah', school: 'Wesley Girls', score: 91.2, grade: 'A1', district: 'Central Region' },
        { rank: 9, name: 'Akua Frimpong', score: 89.8, grade: 'A2', school: 'Holy Child', district: 'Central Region' },
        { rank: 10, name: 'Adwoa Sarpong', score: 87.0, grade: 'A2', school: 'Opoku Ware', district: 'Ashanti Region' },
    ],
    English: [
        { rank: 1, name: 'Efua Mensah', school: 'Wesley Girls', score: 99.5, grade: 'A1', district: 'Central Region' },
        { rank: 2, name: 'Ama Donkor', school: 'St. Louis SHS', score: 98.0, grade: 'A1', district: 'Eastern Region' },
        { rank: 3, name: 'Adwoa Sarpong', score: 96.4, grade: 'A1', school: 'Opoku Ware', district: 'Ashanti Region' },
        { rank: 4, name: 'Akua Frimpong', score: 95.1, grade: 'A1', school: 'Holy Child', district: 'Central Region' },
        { rank: 5, name: 'Osmond Kwame', school: 'Lincoln High', score: 94.8, grade: 'A1', district: 'Volta Region', you: true },
        { rank: 6, name: 'Abena Osei', school: 'Achimota SHS', score: 93.3, grade: 'A1', district: 'Greater Accra' },
        { rank: 7, name: 'Kwame Asante', school: 'Prempeh College', score: 91.6, grade: 'A1', district: 'Ashanti Region' },
        { rank: 8, name: 'Kwesi Annan', score: 90.4, grade: 'A2', school: 'Labone SHS', district: 'Greater Accra' },
        { rank: 9, name: 'Yaw Darko', score: 88.7, grade: 'A2', school: 'Mfantsipim', district: 'Central Region' },
        { rank: 10, name: 'Kofi Boateng', school: 'GUSS', score: 85.2, grade: 'B2', district: 'Greater Accra' },
    ],
    'Social Studies': [
        { rank: 1, name: 'Ama Donkor', school: 'St. Louis SHS', score: 97.6, grade: 'A1', district: 'Eastern Region' },
        { rank: 2, name: 'Abena Osei', school: 'Achimota SHS', score: 96.2, grade: 'A1', district: 'Greater Accra' },
        { rank: 3, name: 'Efua Mensah', school: 'Wesley Girls', score: 95.0, grade: 'A1', district: 'Central Region' },
        { rank: 4, name: 'Adwoa Sarpong', score: 93.8, grade: 'A1', school: 'Opoku Ware', district: 'Ashanti Region' },
        { rank: 5, name: 'Kwame Asante', school: 'Prempeh College', score: 92.5, grade: 'A1', district: 'Ashanti Region' },
        { rank: 6, name: 'Osmond Kwame', school: 'Lincoln High', score: 91.3, grade: 'A1', district: 'Volta Region', you: true },
        { rank: 7, name: 'Kofi Boateng', school: 'GUSS', score: 89.7, grade: 'A2', district: 'Greater Accra' },
        { rank: 8, name: 'Akua Frimpong', score: 87.4, grade: 'A2', school: 'Holy Child', district: 'Central Region' },
        { rank: 9, name: 'Yaw Darko', score: 85.9, grade: 'B2', school: 'Mfantsipim', district: 'Central Region' },
        { rank: 10, name: 'Kwesi Annan', score: 83.2, grade: 'B3', school: 'Labone SHS', district: 'Greater Accra' },
    ],
};

const rankColors = ['text-amber-400', 'text-slate-300', 'text-amber-700'];
const rankBg = ['bg-amber-500/10 border-amber-500/20', 'bg-slate-500/10 border-slate-500/20', 'bg-amber-800/10 border-amber-800/20'];

export default function RegionalLeaderboard() {
    const [activeSubject, setActiveSubject] = useState('Overall');
    const data = leaderboardData[activeSubject] ?? [];
    const myEntry = data.find(d => d.you);
    const podium = data.slice(0, 3);

    return (
        <div className="max-w-5xl mx-auto space-y-10 pb-20">
            {/* Header */}
            <div className="relative bg-netflix-gray rounded-[4rem] overflow-hidden border border-white/5 shadow-2xl p-12">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 via-transparent to-indigo-900/10" />
                <div className="absolute top-0 right-0 p-12 opacity-5">
                    <Trophy className="w-64 h-64 text-amber-400" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 text-amber-400 mb-4">
                        <MapPin className="w-5 h-5 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Volta Region • National Rankings</span>
                    </div>
                    <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">
                        Regional <span className="text-amber-400">Leaderboard</span>
                    </h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest max-w-xl">
                        Live rankings synced to MoE portability database. Updated after every assessment.
                    </p>
                    {myEntry && (
                        <div className="mt-6 inline-flex items-center gap-4 bg-indigo-500/10 border border-indigo-500/20 px-6 py-3 rounded-2xl">
                            <Zap className="w-4 h-4 text-indigo-400 fill-indigo-400" />
                            <span className="text-xs font-black text-indigo-300 uppercase tracking-widest">
                                Your Rank: <span className="text-white">#{myEntry.rank}</span> — {myEntry.score}% — {activeSubject}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Subject Tabs */}
            <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
                {subjects.map(sub => (
                    <button
                        key={sub}
                        onClick={() => setActiveSubject(sub)}
                        className={`flex-shrink-0 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${activeSubject === sub
                            ? 'bg-white text-black shadow-lg'
                            : 'bg-white/5 text-slate-500 border border-white/5 hover:border-white/20 hover:text-white'}`}
                    >
                        {sub}
                    </button>
                ))}
            </div>

            {/* Podium — top 3 */}
            <div className="grid grid-cols-3 gap-4 px-4">
                {/* 2nd */}
                <div className={`flex flex-col items-center pt-8 pb-6 px-4 rounded-[2.5rem] border ${rankBg[1]} text-center order-1`}>
                    <Medal className={`w-8 h-8 mb-3 ${rankColors[1]}`} />
                    <div className={`text-3xl font-black italic tracking-tighter mb-1 ${rankColors[1]}`}>#2</div>
                    <div className="text-xs font-black text-white truncate w-full">{podium[1]?.name}</div>
                    <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">{podium[1]?.school}</div>
                    <div className="text-lg font-black text-slate-300 mt-3 italic">{podium[1]?.score}%</div>
                    <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{podium[1]?.district}</div>
                </div>

                {/* 1st */}
                <div className={`flex flex-col items-center pt-4 pb-8 px-4 rounded-[2.5rem] border ${rankBg[0]} text-center order-2 scale-105 shadow-2xl shadow-amber-500/10`}>
                    <Crown className={`w-10 h-10 mb-3 ${rankColors[0]} drop-shadow-lg`} />
                    <div className={`text-4xl font-black italic tracking-tighter mb-1 ${rankColors[0]}`}>#1</div>
                    <div className="text-sm font-black text-white truncate w-full">{podium[0]?.name}</div>
                    <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">{podium[0]?.school}</div>
                    <div className="text-2xl font-black text-amber-400 mt-3 italic">{podium[0]?.score}%</div>
                    <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{podium[0]?.district}</div>
                </div>

                {/* 3rd */}
                <div className={`flex flex-col items-center pt-10 pb-5 px-4 rounded-[2.5rem] border ${rankBg[2]} text-center order-3`}>
                    <Medal className={`w-7 h-7 mb-3 ${rankColors[2]}`} />
                    <div className={`text-2xl font-black italic tracking-tighter mb-1 ${rankColors[2]}`}>#3</div>
                    <div className="text-xs font-black text-white truncate w-full">{podium[2]?.name}</div>
                    <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">{podium[2]?.school}</div>
                    <div className="text-lg font-black text-slate-400 mt-3 italic">{podium[2]?.score}%</div>
                    <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{podium[2]?.district}</div>
                </div>
            </div>

            {/* Full Rankings Table */}
            <div className="bg-netflix-gray rounded-[3rem] border border-white/5 shadow-2xl overflow-hidden">
                <div className="px-10 py-6 border-b border-white/5 flex items-center justify-between">
                    <h2 className="text-xl font-black text-white italic tracking-tighter uppercase">Full Rankings</h2>
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        <TrendingUp className="w-4 h-4" /> Live · {data.length} Students
                    </div>
                </div>

                <div className="divide-y divide-white/5">
                    {data.map((entry) => (
                        <div
                            key={entry.rank}
                            className={`flex items-center gap-6 px-10 py-5 transition-all ${entry.you
                                ? 'bg-indigo-600/10 border-l-2 border-indigo-500'
                                : 'hover:bg-white/5'}`}
                        >
                            {/* Rank */}
                            <div className={`w-12 text-center font-black italic text-lg ${entry.rank <= 3 ? rankColors[entry.rank - 1] : 'text-slate-600'}`}>
                                #{entry.rank}
                            </div>

                            {/* Avatar */}
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shadow-lg flex-shrink-0 ${entry.you ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400'}`}>
                                {entry.name.charAt(0)}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className={`font-black text-sm ${entry.you ? 'text-indigo-300' : 'text-white'}`}>{entry.name}</span>
                                    {entry.you && <span className="text-[8px] bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded font-black uppercase tracking-widest">You</span>}
                                </div>
                                <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mt-0.5">{entry.school} · {entry.district}</div>
                            </div>

                            {/* Score */}
                            <div className="text-right flex-shrink-0">
                                <div className={`text-xl font-black italic ${entry.you ? 'text-indigo-400' : 'text-white'}`}>{entry.score}%</div>
                                <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{entry.grade}</div>
                            </div>

                            <ChevronRight className="w-4 h-4 text-slate-700 flex-shrink-0" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
