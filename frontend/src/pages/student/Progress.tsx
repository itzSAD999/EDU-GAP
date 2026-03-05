import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    TrendingUp, Award, Zap, ChevronRight, Activity, Target,
    BookOpen, Sparkles, AlertTriangle, ShieldCheck, Search,
    CheckCircle2, X, Brain, RotateCcw, Globe, School, User
} from 'lucide-react';
import {
    NATIONAL_CURRICULUM_SUBTOPICS,
    SCHOOL_CURRICULUM_SUBTOPICS,
    PERSONAL_SPACE_SUBTOPICS,
} from '../../data/mockData';

// ─── Subject list ─────────────────────────────────────────────────────────────
const SUBJECTS = [
    { name: 'Science', mastery: 75, gaps: 3, color: 'bg-netflix-red' },
    { name: 'Mathematics', mastery: 42, gaps: 5, color: 'bg-indigo-500' },
    { name: 'English', mastery: 88, gaps: 1, color: 'bg-emerald-500' },
    { name: 'Social Studies', mastery: 64, gaps: 2, color: 'bg-amber-500' },
];

type MasteryTab = 'national' | 'school' | 'personal';

function getMasteryData(tab: MasteryTab, subject: string) {
    if (tab === 'national') {
        return (NATIONAL_CURRICULUM_SUBTOPICS[subject] ?? []).map(st => ({ ...st, meta: null as string | null }));
    }
    if (tab === 'school') {
        return (SCHOOL_CURRICULUM_SUBTOPICS[subject] ?? []).map(st => ({
            ...st,
            meta: st.dueDate ? `Due ${st.dueDate} · ${st.assignedBy}` : st.assignedBy,
        }));
    }
    return (PERSONAL_SPACE_SUBTOPICS[subject] ?? []).map(st => ({ ...st, meta: st.source }));
}

const GAP_ALERTS = [
    { topic: 'Respiration', subject: 'Science', assigned: 'Ms. Abena Mensah', startsIn: '45 Mins', id: 1 },
    { topic: 'Algebra Basics', subject: 'Mathematics', assigned: 'Mr. Kwesi Boateng', startsIn: 'Tomorrow 8am', id: 2 },
];

const HISTORY_BARS = [20, 35, 30, 55, 65, 58, 75, 82, 78, 92];

function heatColor(score: number) {
    if (score >= 80) return 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]';
    if (score >= 60) return 'bg-emerald-200 text-emerald-900';
    if (score >= 40) return 'bg-amber-200 text-amber-900 shadow-[0_0_15px_rgba(245,158,11,0.2)]';
    return 'bg-netflix-red text-white shadow-[0_0_15px_rgba(229,9,20,0.3)]';
}

function statusBadge(status: string) {
    const map: Record<string, string> = {
        Mastered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        Developing: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        Gap: 'bg-netflix-red/10 text-netflix-red border-netflix-red/20',
        Critical: 'bg-red-700/20 text-red-300 border-red-700/30',
    };
    return map[status] ?? map['Developing'];
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function Progress() {
    const navigate = useNavigate();
    const [mode, setMode] = useState<'school' | 'personal'>('school');
    const [subject, setSubject] = useState('Science');
    const [masteryTab, setMasteryTab] = useState<MasteryTab>('national');
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'All' | 'Mastered' | 'Developing' | 'Gap' | 'Critical'>('All');
    const [dismissed, setDismissed] = useState<number[]>([]);
    const [acknowledged, setAcknowledged] = useState<number[]>([]);
    const [toast, setToast] = useState<string | null>(null);
    const [checkStarted, setCheckStarted] = useState(false);

    const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3500); };

    const allSubtopics = getMasteryData(masteryTab, subject);
    const visibleSubtopics = allSubtopics
        .filter(st => filter === 'All' || st.status === filter)
        .filter(st => !search || st.name.toLowerCase().includes(search.toLowerCase()));

    const activeAlerts = GAP_ALERTS.filter(a => !dismissed.includes(a.id));
    const subjectData = SUBJECTS.find(s => s.name === subject) ?? SUBJECTS[0];
    const gaps = SUBJECTS.reduce((acc, s) => acc + s.gaps, 0);
    const mastered = Object.values(NATIONAL_CURRICULUM_SUBTOPICS)
        .flat().filter(st => st.status === 'Mastered').length;
    const overall = Math.round(SUBJECTS.reduce((acc, s) => acc + s.mastery, 0) / SUBJECTS.length);

    return (
        <div className="space-y-10 pb-20 max-w-7xl mx-auto">
            {/* Toast */}
            {toast && (
                <div className="fixed top-6 right-6 z-50 bg-netflix-gray border border-white/10 text-white text-sm font-black px-6 py-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300 max-w-sm">
                    {toast}
                </div>
            )}

            {/* Billboard */}
            <div className="relative h-[280px] rounded-[3rem] overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/80 to-transparent z-10" />
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-40" alt="Progress" />
                <div className="absolute inset-0 z-20 p-10 flex items-center gap-8">
                    <div className="w-28 h-28 rounded-[2rem] bg-indigo-600 flex items-center justify-center text-5xl font-black shadow-2xl border-2 border-white/20">O</div>
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="bg-netflix-red text-white text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full">Persistent Profile</span>
                            <div className="flex items-center gap-2 text-emerald-500 font-black text-[10px] uppercase tracking-widest bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
                                <ShieldCheck className="w-3 h-3" /> Transition Ready
                            </div>
                        </div>
                        <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-1 leading-none">Osmond Kwame</h1>
                        <p className="text-slate-400 font-medium text-sm mb-3">JHS 3 → SHS Transition · ID: <span className="text-white font-bold select-all">EG-2026-0894</span></p>
                        <div className="flex gap-6">
                            {[
                                { val: `${overall}%`, label: 'Overall Mastery', color: 'text-white' },
                                { val: mastered.toString(), label: 'Topics Mastered', color: 'text-emerald-400' },
                                { val: gaps.toString(), label: 'Active Gaps', color: 'text-netflix-red' },
                            ].map((s, i) => (
                                <div key={i}>
                                    <div className={`text-2xl font-black ${s.color}`}>{s.val}</div>
                                    <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mode switcher */}
            <div className="flex gap-4 p-2 bg-netflix-gray rounded-[2rem] border border-white/5 max-w-fit mx-auto">
                {([
                    { id: 'school' as const, icon: <BookOpen className="w-4 h-4" />, label: 'Academic Journey' },
                    { id: 'personal' as const, icon: <Sparkles className="w-4 h-4" />, label: 'Strategic Growth' },
                ] as const).map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setMode(tab.id)}
                        className={`flex items-center gap-3 px-10 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all ${mode === tab.id ? 'bg-white text-netflix-black shadow-xl scale-105' : 'text-slate-500 hover:text-white'}`}
                    >
                        {tab.icon} {tab.label}
                    </button>
                ))}
            </div>

            {/* ── SCHOOL MODE ──────────────────────────────────────────────── */}
            {mode === 'school' && (
                <div className="grid lg:grid-cols-3 gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="lg:col-span-2 space-y-10">
                        {/* Summary Cards */}
                        <div className="grid grid-cols-3 gap-6">
                            {[
                                { val: 'B+', label: 'Predicted Grade', sub: '↑ Trending Up', sub_color: 'text-emerald-400' },
                                { val: '82%', label: 'WASSCE Readiness', sub: 'JHS Final Phase', sub_color: 'text-slate-500' },
                                { val: mastered.toString(), label: 'Mastered Topics', sub: 'Top 5% in Region', sub_color: 'text-indigo-400' },
                            ].map((c, i) => (
                                <div key={i} className="netflix-card p-8 border-white/5 relative group overflow-hidden hover:scale-105 transition-all cursor-default">
                                    <div className="text-4xl font-black text-white mb-2 tracking-tighter">{c.val}</div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{c.label}</div>
                                    <div className={`mt-3 flex items-center gap-1 text-[10px] font-black uppercase ${c.sub_color}`}>
                                        <Activity className="w-3 h-3" /> {c.sub}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Mastery Map */}
                        <div className="netflix-card p-10 border-white/5 space-y-6">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                    <h2 className="text-xl font-black text-white uppercase tracking-tighter">Mastery Map — {subject}</h2>
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                                        {visibleSubtopics.length}/{allSubtopics.length} subtopics · {subjectData.gaps} gaps
                                    </p>
                                </div>
                                <Link to="/student/practice" className="flex items-center gap-2 px-5 py-2.5 bg-netflix-red text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-netflix-red/20">
                                    <Brain className="w-3 h-3" /> Practice Gaps
                                </Link>
                            </div>

                            {/* 3-tab mastery map selector */}
                            <div className="flex gap-2 flex-wrap">
                                {([
                                    { id: 'national' as MasteryTab, icon: <Globe className="w-3 h-3" />, label: 'National Curriculum' },
                                    { id: 'school' as MasteryTab, icon: <School className="w-3 h-3" />, label: 'School Work' },
                                    { id: 'personal' as MasteryTab, icon: <User className="w-3 h-3" />, label: 'Personal Space' },
                                ]).map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => { setMasteryTab(tab.id); setSearch(''); setFilter('All'); }}
                                        className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all ${masteryTab === tab.id
                                                ? tab.id === 'national' ? 'bg-indigo-600 text-white'
                                                    : tab.id === 'school' ? 'bg-amber-500 text-black'
                                                        : 'bg-emerald-600 text-white'
                                                : 'bg-white/5 text-slate-500 border border-white/5 hover:text-white'
                                            }`}
                                    >
                                        {tab.icon} {tab.label}
                                        <span className="px-1.5 py-0.5 rounded text-[7px] bg-white/20">
                                            {getMasteryData(tab.id, subject).length}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            {/* Subject tabs */}
                            <div className="flex gap-2 flex-wrap">
                                {SUBJECTS.map(s => (
                                    <button
                                        key={s.name}
                                        onClick={() => { setSubject(s.name); setSearch(''); setFilter('All'); }}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all ${subject === s.name ? 'bg-netflix-red text-white shadow-lg shadow-netflix-red/20' : 'bg-white/5 text-slate-500 border border-white/5 hover:text-white'}`}
                                    >
                                        {s.name}
                                        <span className="px-1 py-0.5 rounded text-[7px] bg-white/20">{s.mastery}%</span>
                                    </button>
                                ))}
                            </div>

                            {/* Search + filter */}
                            <div className="flex gap-3 flex-wrap items-center">
                                <div className="flex items-center bg-black/40 border border-white/10 rounded-xl px-4 py-2 flex-1 min-w-[180px] focus-within:border-white/20 transition-all">
                                    <Search className="w-4 h-4 text-slate-500 mr-3 flex-shrink-0" />
                                    <input
                                        value={search}
                                        onChange={e => setSearch(e.target.value)}
                                        placeholder="Search subtopic…"
                                        className="bg-transparent text-white text-xs font-medium placeholder:text-slate-600 outline-none flex-1 min-w-0"
                                    />
                                    {search && <button onClick={() => setSearch('')} className="text-slate-600 hover:text-white ml-2"><X className="w-3 h-3" /></button>}
                                </div>
                                <div className="flex gap-2 flex-wrap">
                                    {(['All', 'Mastered', 'Developing', 'Gap', 'Critical'] as const).map(f => (
                                        <button
                                            key={f}
                                            onClick={() => setFilter(f)}
                                            className={`px-3 py-2 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all ${filter === f
                                                ? f === 'Mastered' ? 'bg-emerald-600 text-white' : f === 'Gap' || f === 'Critical' ? 'bg-netflix-red text-white' : f === 'Developing' ? 'bg-amber-500 text-black' : 'bg-white text-black'
                                                : 'bg-white/5 text-slate-500 border border-white/5 hover:text-white'}`}
                                        >{f}</button>
                                    ))}
                                </div>
                            </div>

                            {/* Subtopic grid */}
                            {visibleSubtopics.length === 0 ? (
                                <div className="text-center py-12 text-slate-700 text-xs font-black uppercase tracking-widest">
                                    {masteryTab === 'personal' ? 'No personal study items yet — upload notes or slides in your Personal Library.' : 'No subtopics match your filter.'}
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {visibleSubtopics.map((st, i) => (
                                        <Link
                                            key={i}
                                            to={`/student/practice?topic=${encodeURIComponent(st.name)}`}
                                            className={`p-5 rounded-2xl flex flex-col justify-between transition-all hover:scale-105 group cursor-pointer ${heatColor(st.score)}`}
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <span className={`text-[7px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${statusBadge(st.status)} bg-black/20 border-black/20 text-current`}>
                                                    {st.status}
                                                </span>
                                                <ChevronRight className="w-3 h-3 opacity-50 group-hover:translate-x-0.5 transition-transform" />
                                            </div>
                                            <div>
                                                <div className="font-black text-xs leading-tight mb-1">{st.name}</div>
                                                {st.meta && <div className="text-[7px] font-bold opacity-60 mb-2 truncate">{st.meta}</div>}
                                                <div className="text-2xl font-black tracking-tighter leading-none">{st.score}%</div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Gap Alerts */}
                        <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-netflix-red/20 space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-netflix-red" /> Gap Sync
                                </h3>
                                <div className="text-[8px] font-black text-netflix-red uppercase tracking-widest animate-pulse">Live</div>
                            </div>
                            {activeAlerts.length === 0 ? (
                                <div className="text-center py-6">
                                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                                    <p className="text-xs font-black text-emerald-400 uppercase tracking-widest">All alerts resolved</p>
                                </div>
                            ) : (
                                activeAlerts.map(alert => (
                                    <div key={alert.id} className="space-y-4">
                                        <p className="text-xs text-slate-500 leading-relaxed">
                                            <span className="text-white font-black">{alert.assigned}</span> flagged <span className="text-white font-black italic">{alert.topic}</span>.
                                        </p>
                                        <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
                                            <div className="flex justify-between items-center mb-1">
                                                <span className="text-[10px] font-black text-white uppercase">Remediation</span>
                                                <button onClick={() => setDismissed(p => [...p, alert.id])} className="text-slate-700 hover:text-white"><X className="w-3 h-3" /></button>
                                            </div>
                                            <div className="text-sm font-black text-white leading-none mb-1">{alert.topic} Session</div>
                                            <div className="text-[10px] font-black text-slate-600 uppercase">Starts in {alert.startsIn}</div>
                                        </div>
                                        <div className="flex gap-2">
                                            {!acknowledged.includes(alert.id) ? (
                                                <button onClick={() => { setAcknowledged(p => [...p, alert.id]); showToast('✓ Added to study plan'); }} className="flex-1 py-2.5 bg-white text-black rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-netflix-red hover:text-white transition-all">
                                                    Acknowledge
                                                </button>
                                            ) : (
                                                <div className="flex-1 py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2">
                                                    <CheckCircle2 className="w-3 h-3" /> Done
                                                </div>
                                            )}
                                            <Link to="/student/practice" className="px-4 py-2.5 bg-netflix-red/10 border border-netflix-red/20 text-netflix-red rounded-xl font-black text-[10px] hover:bg-netflix-red hover:text-white transition-all flex items-center">
                                                <Brain className="w-3 h-3" />
                                            </Link>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Profile card */}
                        <div className="netflix-card p-8 border-white/5 space-y-5">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-indigo-400" /> Persistent Profile
                            </h3>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                                    <Award className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-base font-black text-white">Volta Region</div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">District Index</div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { label: 'Literacy Level', val: 'Advanced', color: 'text-emerald-400' },
                                    { label: 'Numeracy Level', val: 'Developing', color: 'text-amber-400' },
                                    { label: 'National Rank', val: 'Top 15%', color: 'text-indigo-400' },
                                ].map((row, i) => (
                                    <div key={i} className="flex justify-between items-center py-2.5 border-b border-white/5 last:border-0">
                                        <span className="text-[10px] font-black text-slate-500 uppercase">{row.label}</span>
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${row.color}`}>{row.val}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── PERSONAL / STRATEGIC MODE ─────────────────────────────── */}
            {mode === 'personal' && (
                <div className="grid lg:grid-cols-3 gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="lg:col-span-2 space-y-10">
                        {/* Transition Assessment */}
                        <div className="bg-indigo-600 rounded-[3rem] p-12 text-white shadow-2xl shadow-indigo-500/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-12 opacity-10 scale-150 rotate-12 group-hover:scale-[1.7] transition-transform">
                                <ShieldCheck className="w-48 h-48" />
                            </div>
                            <div className="relative z-10 max-w-xl">
                                <div className="flex items-center gap-2 mb-4">
                                    <Activity className="w-5 h-5 animate-pulse" />
                                    <span className="text-xs font-black uppercase tracking-[0.4em]">Transition Assessment</span>
                                </div>
                                <h2 className="text-4xl font-black uppercase tracking-tighter leading-tight mb-5">Rapid Numeracy & Literacy Check</h2>
                                <p className="text-indigo-100 mb-8 leading-relaxed font-medium">
                                    Assess competency for <span className="font-black text-white">SHS Entry Stage</span>. Results follow your profile to your new institution.
                                </p>
                                <div className="flex gap-4 flex-wrap">
                                    {!checkStarted ? (
                                        <>
                                            <button
                                                onClick={() => { setCheckStarted(true); showToast('✓ Transition Assessment started!'); navigate('/student/quiz/take'); }}
                                                className="bg-white text-indigo-600 font-black px-10 py-4 rounded-3xl text-xs uppercase tracking-widest shadow-2xl hover:bg-black hover:text-white transition-all hover:scale-105 active:scale-95"
                                            >Start Primary Check</button>
                                            <Link to="/student/archives" className="bg-indigo-500/40 text-white font-black px-8 py-4 rounded-3xl text-xs uppercase tracking-widest border border-white/20 hover:bg-white hover:text-black transition-all">
                                                View Past Results
                                            </Link>
                                        </>
                                    ) : (
                                        <div className="flex items-center gap-3 bg-white/20 px-6 py-4 rounded-2xl">
                                            <CheckCircle2 className="w-5 h-5" />
                                            <span className="font-black text-xs uppercase tracking-widest">Assessment In Progress</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Growth History */}
                        <div className="netflix-card p-10 border-white/5">
                            <h2 className="text-xl font-black text-white uppercase tracking-tighter mb-8 flex items-center gap-3">
                                <TrendingUp className="w-5 h-5 text-indigo-400" /> Persistent Growth History
                            </h2>
                            <div className="h-[200px] flex items-end gap-2">
                                {HISTORY_BARS.map((v, i) => (
                                    <div key={i} className="flex-1 flex flex-col justify-end group" style={{ height: '100%' }}>
                                        <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity mb-1">
                                            <span className="text-[9px] font-black text-white">{v}%</span>
                                        </div>
                                        <div
                                            className="bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-2xl transition-all duration-500 group-hover:from-netflix-red group-hover:to-red-400 group-hover:shadow-[0_0_15px_rgba(229,9,20,0.4)] cursor-pointer"
                                            style={{ height: `${v}%` }}
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between mt-5 text-[9px] font-black text-slate-600 uppercase tracking-widest">
                                <span>JHS 1 Start</span><span>JHS 2</span><span>JHS 3 (Now)</span>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Credentials */}
                        <div className="netflix-card p-8 border-white/5">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                                <ShieldCheck className="w-4 h-4 text-indigo-400" /> Verified Credentials
                            </h3>
                            <div className="space-y-3">
                                {[
                                    { icon: <Zap className="w-5 h-5" />, label: 'Science Badge I', sub: 'Verified by MoE', color: 'group-hover:text-indigo-400' },
                                    { icon: <Award className="w-5 h-5" />, label: 'Numeracy Expert', sub: 'National Level', color: 'group-hover:text-emerald-400' },
                                    { icon: <Target className="w-5 h-5" />, label: 'JHS Graduate', sub: 'Pending — 3 gaps to close', color: 'group-hover:text-amber-400' },
                                ].map((cred, i) => (
                                    <Link key={i} to="/student/archives" className="flex items-center gap-4 p-4 bg-black/40 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-all group">
                                        <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 transition-colors ${cred.color}`}>{cred.icon}</div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-xs font-black text-white uppercase mb-0.5 truncate">{cred.label}</div>
                                            <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest truncate">{cred.sub}</div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-white transition-colors" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Sync */}
                        <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 space-y-5">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <RotateCcw className="w-4 h-4 text-indigo-400" /> Sync Status
                            </h3>
                            {[
                                { label: 'Inter-Regional Sync', val: 100, status: 'Active', color: 'text-emerald-400', bar: 'bg-emerald-500' },
                                { label: 'National Profile', val: 45, status: 'Restricted', color: 'text-amber-400', bar: 'bg-amber-500' },
                                { label: 'SHS Access Clearance', val: 82, status: '82% Complete', color: 'text-indigo-400', bar: 'bg-indigo-500' },
                            ].map((row, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-[10px] font-black text-slate-500 uppercase">{row.label}</span>
                                        <span className={`text-[9px] font-black uppercase italic ${row.color}`}>{row.status}</span>
                                    </div>
                                    <div className="w-full bg-black h-1.5 rounded-full overflow-hidden">
                                        <div className={`${row.bar} h-full rounded-full`} style={{ width: `${row.val}%` }} />
                                    </div>
                                </div>
                            ))}
                            <p className="text-[9px] text-slate-600 leading-relaxed">Profile encrypted · Shared only with authorized SHS/TVET during transition.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
