import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Activity,
    Brain,
    Target,
    Library,
    Zap,
    Play,
    GraduationCap,
    ShieldCheck,
    FileText,
    ChevronDown,
    ChevronUp,
    Users,
    Flame
} from 'lucide-react';

export default function LearningMode() {
    const [activeZone, setActiveZone] = useState('standard');
    const [selectedSubject, setSelectedSubject] = useState('Integrated Science');
    const [expandedTopic, setExpandedTopic] = useState<number | null>(null);

    const zones = [
        { id: 'standard', label: 'EduGap Standard', icon: <ShieldCheck className="w-4 h-4" />, color: 'netflix-red' },
        { id: 'faculty', label: 'Faculty Directives', icon: <GraduationCap className="w-4 h-4" />, color: 'indigo-500' },
        { id: 'personal', label: 'Personal Library', icon: <Library className="w-4 h-4" />, color: 'emerald-500' }
    ];

    const curriculum = {
        subjects: ['Integrated Science', 'Core Mathematics', 'English Language', 'Social Studies'],
        content: {
            'Integrated Science': [
                {
                    id: 1,
                    topic: 'Diversity of Matter',
                    mastery: 65,
                    subtopics: [
                        { name: 'Acids & Bases', status: 'mastered', score: 85 },
                        { name: 'Atomic Structure', status: 'learning', score: 45 },
                        { name: 'Chemical Bonds', status: 'not-started', score: 0 },
                        { name: 'Mixtures & Compounds', status: 'mastered', score: 92 }
                    ]
                },
                {
                    id: 2,
                    topic: 'Cycles',
                    mastery: 42,
                    subtopics: [
                        { name: 'Nitrogen Cycle', status: 'learning', score: 30 },
                        { name: 'Water Cycle', status: 'mastered', score: 88 },
                        { name: 'Life Cycle of Flowering Plants', status: 'learning', score: 55 }
                    ]
                }
            ],
            'Core Mathematics': [
                {
                    id: 4,
                    topic: 'Numbers',
                    mastery: 88,
                    subtopics: [
                        { name: 'Sets', status: 'mastered', score: 95 },
                        { name: 'Real Number System', status: 'mastered', score: 90 },
                        { name: 'Modular Arithmetic', status: 'learning', score: 72 }
                    ]
                }
            ]
        }
    };

    const facultyAssignments = [
        { id: 'q1', title: 'WEEK 4: CIRCULATORY SYSTEMS', type: 'QUIZ', status: 'URGENT', due: '2h remaining', xp: 450 },
        { id: 'q2', title: 'REMEDIAL: ALGEBRA BASICS', type: 'DIRECTIVE', status: 'REQUIRED', due: '2 days left', xp: 300 }
    ];

    return (
        <div className="space-y-12 pb-20">
            {/* Contextual Header / Mastery Status */}
            <div className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-netflix-red -translate-y-8 translate-x-8">
                    <Activity className="w-64 h-64" />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-end md:items-center gap-8">
                    <div>
                        <div className="flex items-center gap-3 text-netflix-red mb-4">
                            <Flame className="w-6 h-6 animate-pulse" />
                            <span className="text-sm font-black uppercase tracking-[0.4em]">12 DAY MASTER STREAK</span>
                        </div>
                        <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-2">Success <span className="text-netflix-red">Engine</span></h1>
                        <p className="text-slate-500 text-xs font-black uppercase tracking-widest leading-relaxed">
                            {activeZone === 'standard' ? 'Explore the unified curriculum. Build your foundation.' :
                                activeZone === 'faculty' ? 'Complete teacher directives and assigned evaluations.' :
                                    'Access your AI-generated practice lab and personal archives.'}
                        </p>
                    </div>
                    <div className="flex gap-10">
                        <div className="text-right">
                            <div className="text-4xl font-black text-white tracking-tighter">1,250</div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total XP</div>
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-black text-emerald-400 tracking-tighter">B2</div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Est. Grade</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tripartite Navigation */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
                {zones.map((zone) => (
                    <button
                        key={zone.id}
                        onClick={() => setActiveZone(zone.id)}
                        className={`group p-8 rounded-[2.5rem] border transition-all duration-500 flex flex-col items-start gap-4 text-left ${activeZone === zone.id
                            ? 'bg-white border-white shadow-[0_20px_60px_rgba(255,255,255,0.1)] -translate-y-2'
                            : 'bg-netflix-gray border-white/5 text-slate-500 hover:border-white/10 hover:bg-white/5'
                            }`}
                    >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${activeZone === zone.id ? 'bg-black text-white' : 'bg-white/5'}`}>
                            {zone.icon}
                        </div>
                        <div className="flex-1 w-full">
                            <div className="flex justify-between items-start w-full">
                                <div className={`text-xs font-black uppercase tracking-widest ${activeZone === zone.id ? 'text-black' : 'text-slate-400'}`}>{zone.label}</div>
                                <div className={`px-2 py-0.5 rounded-lg text-[10px] font-black italic shadow-lg ${activeZone === zone.id ? 'bg-black/10 text-black' : 'bg-white/5 text-slate-500'
                                    }`}>
                                    {zone.id === 'standard' ? 'B+' : zone.id === 'faculty' ? 'A1' : 'A+'}
                                </div>
                            </div>
                            <div className={`text-[10px] font-bold mt-1 ${activeZone === zone.id ? 'text-slate-500' : 'text-slate-600'}`}>
                                {zone.id === 'standard' ? 'Unified Curriculum' : zone.id === 'faculty' ? 'Teacher Assignments' : 'Personal Practice'}
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Zone Content */}
            <div className="px-4">
                {activeZone === 'standard' && (
                    <div className="grid lg:grid-cols-4 gap-12">
                        {/* Subject Sidebar */}
                        <div className="space-y-6">
                            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 mb-4">Select Subject</h3>
                            {curriculum.subjects.map((sub) => (
                                <button
                                    key={sub}
                                    onClick={() => setSelectedSubject(sub)}
                                    className={`w-full p-6 rounded-[2rem] text-left transition-all relative overflow-hidden group flex justify-between items-center ${selectedSubject === sub
                                        ? 'bg-netflix-red text-white shadow-2xl translate-x-3'
                                        : 'bg-netflix-gray border border-white/5 text-slate-500 hover:text-white'
                                        }`}
                                >
                                    <span className="relative z-10 text-xs font-black uppercase tracking-widest">{sub}</span>
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2 py-1 rounded-md text-[8px] font-black tracking-tighter ${sub === 'Core Mathematics' ? 'bg-amber-500/20 text-amber-400' :
                                            sub === 'English Language' ? 'bg-netflix-red/20 text-netflix-red' :
                                                'bg-emerald-500/20 text-emerald-400'
                                            }`}>
                                            {sub === 'Core Mathematics' ? 'B2' : sub === 'English Language' ? 'C4' : 'A1'}
                                        </span>
                                        {selectedSubject === sub && (
                                            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white/20 to-transparent"></div>
                                        )}
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* Hierarchical Explorer */}
                        <div className="lg:col-span-3 space-y-8">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">{selectedSubject} <span className="text-netflix-red">Topics</span></h2>
                                <button className="netflix-button-secondary border-none bg-white/5 py-3 px-6 text-[10px]">
                                    <Target className="w-4 h-4" /> REFRESH AUDIT
                                </button>
                            </div>

                            <div className="space-y-6">
                                {(curriculum.content[selectedSubject as keyof typeof curriculum.content] || []).map((topic) => (
                                    <div key={topic.id} className="bg-netflix-gray rounded-[3rem] border border-white/5 overflow-hidden transition-all hover:border-white/10 shadow-2xl">
                                        <button
                                            onClick={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
                                            className="w-full p-8 flex items-center justify-between group"
                                        >
                                            <div className="flex items-center gap-6">
                                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${expandedTopic === topic.id ? 'bg-netflix-red text-white' : 'bg-white/5 text-slate-600 group-hover:bg-white/10'}`}>
                                                    <FileText className="w-6 h-6" />
                                                </div>
                                                <div className="text-left">
                                                    <h4 className="text-xl font-black text-white tracking-tighter uppercase">{topic.topic}</h4>
                                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">{topic.subtopics.length} SUBTOPICS • {topic.mastery}% MASTERY</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-6">
                                                <div className="hidden md:block w-32 h-1.5 bg-black/40 rounded-full overflow-hidden">
                                                    <div className="h-full bg-netflix-red shadow-[0_0_15px_rgba(229,9,20,0.5)]" style={{ width: `${topic.mastery}%` }}></div>
                                                </div>
                                                {expandedTopic === topic.id ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                                            </div>
                                        </button>

                                        {expandedTopic === topic.id && (
                                            <div className="p-8 pt-0 border-t border-white/5 bg-black/20 animate-in slide-in-from-top-2 duration-300">
                                                <div className="grid md:grid-cols-2 gap-4 mt-8">
                                                    {topic.subtopics.map((sub, i) => (
                                                        <div key={i} className="bg-netflix-gray p-6 rounded-2xl border border-white/5 flex justify-between items-center group/card hover:bg-white/5 transition-all">
                                                            <div>
                                                                <div className="text-xs font-black text-white uppercase tracking-widest mb-1">{sub.name}</div>
                                                                <div className={`text-[8px] font-black uppercase tracking-[0.2em] ${sub.status === 'mastered' ? 'text-emerald-500' : sub.status === 'learning' ? 'text-amber-500' : 'text-slate-600'}`}>
                                                                    {sub.status.replace('-', ' ')} {sub.score > 0 && `• ${sub.score}%`}
                                                                </div>
                                                            </div>
                                                            <Link
                                                                to={`/student/quiz/${sub.name.replace(/\s+/g, '-').toLowerCase()}`}
                                                                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 group-hover/card:bg-netflix-red group-hover/card:text-white transition-all"
                                                            >
                                                                <Play className="w-4 h-4 fill-current" />
                                                            </Link>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="mt-8 pt-8 border-t border-white/5 flex justify-end">
                                                    <Link to="/student/practice/1" className="netflix-button-primary bg-white text-black text-[10px] scale-95 hover:bg-netflix-red hover:text-white">
                                                        <Zap className="w-4 h-4" /> MASTER TOPIC DECK
                                                    </Link>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Anonymous Competition Card */}
                            <div className="bg-black/40 p-10 rounded-[3.5rem] border border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 mt-12 hover:border-white/10 transition-all">
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-white">
                                        <Users className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Competitive Standing</div>
                                        <h4 className="text-xl font-black text-white italic uppercase tracking-tighter">You rank <span className="text-netflix-red">Top 15%</span> nationally</h4>
                                        <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-1">Anonymized data vs 2,400 students in {selectedSubject}.</p>
                                    </div>
                                </div>
                                <Link to="/student/archives" className="netflix-button-primary bg-white text-black text-[10px] py-4 px-8 whitespace-nowrap">
                                    VIEW FULL LEADERBOARD
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {activeZone === 'faculty' && (
                    <div className="space-y-12">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400">
                                <Activity className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Faculty <span className="text-indigo-400">Directives</span></h2>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">School-tailored curriculum & institutional standards.</p>
                            </div>
                        </div>

                        {/* Tailored School Courses */}
                        <div className="grid lg:grid-cols-4 gap-12 mt-8">
                            <div className="space-y-6">
                                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Institutional Courses</h3>
                                {[
                                    { name: 'Advanced Mathematics', grade: 'A1' },
                                    { name: 'Integrated Science Plus', grade: 'B2' },
                                    { name: 'Literature in English', grade: 'A1' },
                                    { name: 'Civic Education', grade: 'C4' }
                                ].map((sub) => (
                                    <button
                                        key={sub.name}
                                        onClick={() => setSelectedSubject(sub.name)}
                                        className={`w-full p-6 rounded-[2rem] text-left transition-all group flex justify-between items-center ${selectedSubject === sub.name
                                            ? 'bg-indigo-600 text-white shadow-2xl'
                                            : 'bg-netflix-gray border border-white/5 text-slate-500 hover:text-white'
                                            }`}
                                    >
                                        <div>
                                            <div className="text-xs font-black uppercase tracking-widest">{sub.name}</div>
                                            <div className="text-[8px] font-bold text-white/50 mt-1 italic uppercase tracking-tighter">School Tailored</div>
                                        </div>
                                        <div className={`px-2 py-1 rounded-md text-[10px] font-black italic shadow-lg ${selectedSubject === sub.name ? 'bg-white/20 text-white' : 'bg-indigo-500/10 text-indigo-400'
                                            }`}>
                                            {sub.grade}
                                        </div>
                                    </button>
                                ))}
                            </div>
                            <div className="lg:col-span-3 space-y-8">
                                <div className="bg-black/40 p-10 rounded-[3.5rem] border border-white/5">
                                    <div className="flex justify-between items-center mb-8">
                                        <h4 className="text-2xl font-black text-white italic uppercase tracking-tighter">Current <span className="text-indigo-400">Directives</span></h4>
                                        <div className="px-4 py-2 bg-indigo-500/10 rounded-full text-indigo-400 text-[10px] font-black uppercase tracking-widest">2 ACTIVE DIRECTIVES</div>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        {facultyAssignments.map((task) => (
                                            <div key={task.id} className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 group hover:border-indigo-500/30 transition-all">
                                                <h3 className="text-lg font-black text-white mb-4 uppercase tracking-tighter italic">{task.title}</h3>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[10px] font-black text-slate-500 uppercase">{task.due}</span>
                                                    <Link to={`/student/quiz/${task.id}`} className="p-3 bg-indigo-500 text-white rounded-xl">
                                                        <Play className="w-4 h-4 fill-current" />
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeZone === 'personal' && (
                    <div className="space-y-12">
                        <div className="flex flex-col md:flex-row justify-between items-center bg-netflix-gray p-12 rounded-[4rem] border border-emerald-500/20 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-12 opacity-5 text-emerald-500">
                                <Library className="w-48 h-48" />
                            </div>
                            <div className="relative z-10 max-w-2xl">
                                <h2 className="text-5xl font-black text-white mb-4 uppercase tracking-tighter italic leading-none">Personal <br /> <span className="text-emerald-500">Resource Library</span></h2>
                                <p className="text-lg text-slate-400 font-medium italic">Your personalized learning vault. AI-generated decks, saved notes, and historical deep-dives.</p>
                            </div>
                            <div className="relative z-10 mt-8 md:mt-0 flex gap-4">
                                <button className="bg-emerald-500 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase italic tracking-widest shadow-lg shadow-emerald-500/20">
                                    ADD NEW RESOURCE
                                </button>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="md:col-span-2 space-y-8">
                                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">Saved Decks & Gizmos</h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {[
                                        { title: 'My Science Notes', count: 24, date: '2 days ago', color: 'indigo' },
                                        { title: 'Math Formulas', count: 12, date: '5 days ago', color: 'emerald' },
                                        { title: 'History Timeline', count: 45, date: '1 week ago', color: 'amber' },
                                        { title: 'French Vocab', count: 88, date: '2 weeks ago', color: 'netflix-red' }
                                    ].map((deck, i) => (
                                        <div key={i} className="bg-netflix-gray p-8 rounded-[3rem] border border-white/5 group hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer">
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="p-4 bg-black/40 rounded-2xl">
                                                    <Brain className="w-8 h-8 text-white opacity-50" />
                                                </div>
                                                <span className="text-[8px] font-black text-slate-500 uppercase">{deck.date}</span>
                                            </div>
                                            <h4 className="text-xl font-black text-white italic uppercase tracking-tighter mb-2">{deck.title}</h4>
                                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{deck.count} CARDS IN DECK</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-8">
                                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">Learning Stats</h3>
                                <div className="bg-black/40 p-10 rounded-[3.5rem] border border-white/5 h-full">
                                    <div className="text-center space-y-8">
                                        <div>
                                            <div className="text-4xl font-black text-white italic tracking-tighter">142</div>
                                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">TOTAL CARDS MASTERED</div>
                                        </div>
                                        <div>
                                            <div className="text-4xl font-black text-emerald-500 italic tracking-tighter">98.2%</div>
                                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">RETENTION RATE</div>
                                        </div>
                                        <div>
                                            <div className="text-4xl font-black text-amber-500 italic tracking-tighter">12.5h</div>
                                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">TOTAL STUDY TIME</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Floating Quick Stats */}
            <div className="fixed bottom-12 left-12 z-[100] hidden md:block">
                <div className="bg-netflix-black/80 backdrop-blur-2xl border border-white/10 p-6 rounded-[2.5rem] shadow-2xl flex items-center gap-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-netflix-red/20 flex items-center justify-center text-netflix-red">
                            <Brain className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Focus Subject</div>
                            <div className="text-xs font-black text-white uppercase italic">{selectedSubject}</div>
                        </div>
                    </div>
                    <div className="w-px h-10 bg-white/5"></div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                            <Target className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Avg Mastery</div>
                            <div className="text-xs font-black text-white italic">72.4%</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Insight Coach Floating Trigger */}
            <div className="fixed bottom-12 right-12 z-[100]">
                <button className="w-20 h-20 bg-netflix-red rounded-full shadow-[0_15px_40px_rgba(229,9,20,0.5)] flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all group relative">
                    <Brain className="w-8 h-8 animate-pulse group-hover:animate-none" />
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-white text-netflix-red rounded-full flex items-center justify-center font-black text-[10px]">2</div>
                </button>
            </div>
        </div>
    );
}
