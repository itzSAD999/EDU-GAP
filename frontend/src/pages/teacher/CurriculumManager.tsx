import { useState } from 'react';
import {
    Plus,
    Trash2,
    Copy,
    ChevronRight,
    GraduationCap,
    FileText,
    Target,
    Zap,
    Search,
    MoreVertical
} from 'lucide-react';

export default function CurriculumManager() {
    const [selectedYear, setSelectedYear] = useState('2026 Academic Year');
    const [expandedTopic, setExpandedTopic] = useState<number | null>(1);

    const curriculum = [
        {
            id: 1,
            subject: 'Integrated Science',
            topics: [
                {
                    id: 10,
                    name: 'Diversity of Matter',
                    subtopics: [
                        { name: 'Acids & Bases', status: 'Mapped', insights: 24 },
                        { name: 'Atomic Structure', status: 'Mapped', insights: 18 },
                        { name: 'Chemical Bonds', status: 'Pending', insights: 0 }
                    ]
                },
                {
                    id: 11,
                    name: 'Cycles',
                    subtopics: [
                        { name: 'Water Cycle', status: 'Mapped', insights: 12 },
                        { name: 'Nitrogen Cycle', status: 'Draft', insights: 5 }
                    ]
                }
            ]
        },
        {
            id: 2,
            subject: 'Core Mathematics',
            topics: [
                {
                    id: 20,
                    name: 'Numbers',
                    subtopics: [
                        { name: 'Sets', status: 'Mapped', insights: 40 },
                        { name: 'Ratio & Proportion', status: 'Mapped', insights: 32 }
                    ]
                }
            ]
        }
    ];

    return (
        <div className="space-y-12 pb-20 pt-10">
            {/* Action Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-netflix-gray p-10 rounded-[3rem] border border-white/5 shadow-2xl">
                <div>
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">Curriculum <span className="text-netflix-red">Architect</span></h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Map subtopics, clone syllabus structures, and identify insight density.</p>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <button className="flex-1 md:flex-none netflix-button-secondary py-4 px-8 text-[10px]">
                        <Copy className="w-4 h-4" /> CLONE PREVIOUS YEAR
                    </button>
                    <button className="flex-1 md:flex-none netflix-button-primary py-4 px-8 text-[10px]">
                        <Plus className="w-4 h-4" /> ADD SUBJECT
                    </button>
                </div>
            </div>

            <div className="grid lg:grid-cols-4 gap-12">
                {/* Years & Filter Sidebar */}
                <div className="space-y-8">
                    <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-xl">
                        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-8 flex items-center gap-2">
                            <Target className="w-4 h-4 text-netflix-red" /> Scope Control
                        </h3>
                        <div className="space-y-3">
                            {['2026 Academic Year', '2025 Archive', 'TVET Masters', 'JHS Bridge'].map((year) => (
                                <button
                                    key={year}
                                    onClick={() => setSelectedYear(year)}
                                    className={`w-full p-4 rounded-2xl text-left text-xs font-black transition-all ${selectedYear === year
                                            ? 'bg-white text-black translate-x-3 shadow-xl'
                                            : 'text-slate-500 hover:text-white hover:bg-white/5'
                                        } `}
                                >
                                    {year}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="netflix-card p-8 border-indigo-500/20 shadow-[0_0_50px_rgba(99,102,241,0.1)]">
                        <div className="flex items-center gap-3 mb-4 text-indigo-400">
                            <Zap className="w-5 h-5" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Rapid Import</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold mb-6">Import subtopics from CSV or JSON structure.</p>
                        <button className="w-full py-4 text-[10px] font-black bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl uppercase tracking-widest transition-all">
                            UPLOAD STRUCTURE
                        </button>
                    </div>
                </div>

                {/* Main Hierarchy View */}
                <div className="lg:col-span-3 space-y-10">
                    <div className="flex justify-between items-center px-4">
                        <div className="flex items-center gap-4">
                            <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic">{selectedYear}</h2>
                            <span className="text-[10px] bg-netflix-red text-white px-3 py-1 rounded-full font-black uppercase tracking-widest">ACTIVE</span>
                        </div>
                        <div className="flex bg-netflix-gray px-6 py-2 rounded-full border border-white/5">
                            <Search className="w-4 h-4 text-slate-500 my-auto mr-4" />
                            <input
                                type="text"
                                placeholder="Filter subtopics..."
                                className="bg-transparent border-none focus:ring-0 text-xs text-white placeholder:text-slate-700 w-48 font-black uppercase tracking-widest"
                            />
                        </div>
                    </div>

                    <div className="space-y-6">
                        {curriculum.map((subj) => (
                            <div key={subj.id} className="netflix-card p-10 border-white/5">
                                <div className="flex justify-between items-center mb-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-netflix-red">
                                            <GraduationCap className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black text-white uppercase tracking-tight">{subj.subject}</h3>
                                            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">WAEC Standard • {subj.topics.length} CORE TOPICS</p>
                                        </div>
                                    </div>
                                    <button className="p-3 bg-white/5 rounded-xl text-slate-500 hover:text-white transition-colors">
                                        <MoreVertical className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="space-y-4 px-4">
                                    {subj.topics.map((topic) => (
                                        <div key={topic.id} className="bg-black/30 rounded-3xl border border-white/5 overflow-hidden group">
                                            <button
                                                onClick={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
                                                className="w-full p-6 flex justify-between items-center hover:bg-white/5 transition-all"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="w-2 h-2 rounded-full bg-netflix-red"></div>
                                                    <span className="font-black text-lg text-slate-300 uppercase italic tracking-tighter group-hover:text-white">{topic.name}</span>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{topic.subtopics.length} Subtopics</span>
                                                    <ChevronRight className={`w-5 h-5 transition-transform ${expandedTopic === topic.id ? 'rotate-90' : ''}`} />
                                                </div>
                                            </button>

                                            {expandedTopic === topic.id && (
                                                <div className="p-6 pt-0 space-y-3 animate-in fade-in slide-in-from-top-2">
                                                    {topic.subtopics.map((sub, i) => (
                                                        <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl group/sub">
                                                            <div className="flex items-center gap-4">
                                                                <FileText className="w-4 h-4 text-slate-500 group-hover/sub:text-netflix-red transition-colors" />
                                                                <span className="text-sm font-black text-slate-400 uppercase tracking-tight group-hover/sub:text-white">{sub.name}</span>
                                                            </div>
                                                            <div className="flex items-center gap-6">
                                                                <div className="flex items-center gap-2">
                                                                    <div className={`w-1.5 h-1.5 rounded-full ${sub.status === 'Mapped' ? 'bg-emerald-500' : 'bg-amber-400'}`}></div>
                                                                    <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">{sub.status}</span>
                                                                </div>
                                                                <div className="text-[10px] font-black text-white bg-black/50 px-3 py-1 rounded-lg">
                                                                    {sub.insights} INSIGHTS
                                                                </div>
                                                                <button className="text-slate-700 hover:text-netflix-red transition-colors">
                                                                    <Trash2 className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    <button className="w-full p-4 border-2 border-dashed border-white/5 rounded-2xl text-[10px] font-black text-slate-600 uppercase tracking-widest hover:border-netflix-red/30 hover:text-white transition-all mt-4">
                                                        + ADD SUBTOPIC TO {topic.name}
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    <button className="w-full p-8 border-2 border-dashed border-white/5 rounded-[2.5rem] flex items-center justify-center gap-4 text-slate-600 hover:text-netflix-red hover:border-netflix-red/30 transition-all">
                                        <Plus className="w-8 h-8" />
                                        <span className="font-black uppercase tracking-widest text-xs">Register New Topic in {subj.subject}</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
