import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    BookOpen, Users, ClipboardList, FileText, MessageSquare,
    ChevronRight, Download, Calendar, Sparkles, ArrowLeft,
    ShieldCheck, Zap, Brain, Target, Video, FileQuestion,
    Presentation, StickyNote, Layers, Plus, X, Trash2,
    Edit3, Check, Upload, Play
} from 'lucide-react';
// XP wired in via App.tsx provider — import here for upload reward
import { useXP } from '../../context/XPContext';

type LibraryCategory = 'My Slides' | 'My Questions' | 'My Notes' | 'Practice Sets';

interface LibraryItem {
    id: number;
    title: string;
    category: LibraryCategory;
    type: string;
    date: string;
    icon: React.ReactNode;
    color: string;
    bg: string;
}

const ICON_MAP: Record<LibraryCategory, { icon: React.ReactNode; color: string; bg: string; type: string }> = {
    'My Slides': { icon: <Presentation className="w-5 h-5" />, color: 'text-emerald-400', bg: 'bg-emerald-500/10', type: 'PPTX' },
    'My Questions': { icon: <FileQuestion className="w-5 h-5" />, color: 'text-purple-400', bg: 'bg-purple-500/10', type: 'Quiz' },
    'My Notes': { icon: <StickyNote className="w-5 h-5" />, color: 'text-amber-400', bg: 'bg-amber-500/10', type: 'Note' },
    'Practice Sets': { icon: <FileText className="w-5 h-5" />, color: 'text-indigo-400', bg: 'bg-indigo-600/10', type: 'PDF' },
};

export default function ClassSpace() {
    const [activeTab, setActiveTab] = useState<'feed' | 'directives' | 'assignments' | 'library'>('feed');
    const [activeDirectiveCategory, setActiveDirectiveCategory] = useState('All');
    const [activeLibraryCategory, setActiveLibraryCategory] = useState<'All' | LibraryCategory>('All');

    // ── Personal Library state ──────────────────────────────────────────────
    const [libraryItems, setLibraryItems] = useState<LibraryItem[]>([
        { id: 1, title: 'Cell Organelles Summary Slides', category: 'My Slides', type: 'PPTX', date: 'Today', icon: <Presentation className="w-5 h-5" />, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        { id: 2, title: 'Respiration Quiz — Self-Test', category: 'My Questions', type: 'Quiz', date: 'Yesterday', icon: <FileQuestion className="w-5 h-5" />, color: 'text-purple-400', bg: 'bg-purple-500/10' },
        { id: 3, title: 'Matter Chapter Notes', category: 'My Notes', type: 'Note', date: '3 days ago', icon: <StickyNote className="w-5 h-5" />, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        { id: 4, title: 'Genetics Practice Set Vol 2', category: 'Practice Sets', type: 'PDF', date: '5 days ago', icon: <FileText className="w-5 h-5" />, color: 'text-indigo-400', bg: 'bg-indigo-600/10' },
        { id: 5, title: 'Forces & Motion Key Points', category: 'My Slides', type: 'PPTX', date: 'Oct 08', icon: <Presentation className="w-5 h-5" />, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        { id: 6, title: 'Chemical Reactions Quick Quiz', category: 'My Questions', type: 'Quiz', date: 'Oct 06', icon: <FileQuestion className="w-5 h-5" />, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    ]);
    const [showUpload, setShowUpload] = useState(false);
    const [uploadTitle, setUploadTitle] = useState('');
    const [uploadCategory, setUploadCategory] = useState<LibraryCategory>('My Notes');
    const [uploadGapTopic, setUploadGapTopic] = useState('');
    const [uploadFileName, setUploadFileName] = useState('');
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingTitle, setEditingTitle] = useState('');
    const fileRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();
    const { addXP } = useXP();

    const handleUpload = () => {
        if (!uploadTitle.trim()) return;
        const meta = ICON_MAP[uploadCategory];
        const newItem: LibraryItem = {
            id: Date.now(),
            title: uploadTitle.trim(),
            category: uploadCategory,
            type: uploadFileName ? uploadFileName.split('.').pop()?.toUpperCase() ?? meta.type : meta.type,
            date: 'Just now',
            icon: meta.icon,
            color: meta.color,
            bg: meta.bg,
        };
        setLibraryItems(prev => [newItem, ...prev]);
        addXP(15, `Library upload — ${uploadTitle.trim()}`);
        setUploadTitle('');
        setUploadFileName('');
        setUploadGapTopic('');
        setUploadCategory('My Notes');
        setShowUpload(false);
    };

    const handleDelete = (id: number) => setLibraryItems(prev => prev.filter(i => i.id !== id));

    const startEdit = (item: LibraryItem) => { setEditingId(item.id); setEditingTitle(item.title); };
    const saveEdit = () => {
        if (editingTitle.trim()) {
            setLibraryItems(prev => prev.map(i => i.id === editingId ? { ...i, title: editingTitle.trim() } : i));
        }
        setEditingId(null);
    };

    const filteredLibrary = activeLibraryCategory === 'All'
        ? libraryItems
        : libraryItems.filter(l => l.category === activeLibraryCategory);

    // ── Class data ──────────────────────────────────────────────────────────
    const classData = {
        name: 'Integrated Science — Form 3A',
        teacher: 'Mrs. Abena Mensah',
        teacherImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
        code: 'SCI-3A-2026',
        students: 34,
    };

    const feed = [
        { id: 1, type: 'announcement', title: 'Mid-term Revision Materials Uploaded', content: "I've uploaded the revision kits for the upcoming mid-term exams. Please review the 'Matter' section thoroughly.", date: '2 hours ago', icon: <MessageSquare className="w-5 h-5" /> },
        { id: 2, type: 'assignment', title: 'New Homework: Cellular Respiration', date: 'Yesterday', icon: <ClipboardList className="w-5 h-5 text-netflix-red" /> },
        { id: 3, type: 'material', title: 'Faculty Directive: Form 3 Syllabus PDF', date: '3 days ago', icon: <FileText className="w-5 h-5 text-indigo-400" /> },
    ];

    const directiveCategories = ['All', 'Learning Resources', 'Videos', 'Slides', 'Question Banks', 'Syllabi'];
    const directives = [
        { title: 'Cell Biology Revision Guide', category: 'Learning Resources', size: '2.4 MB', type: 'PDF', date: 'Oct 12', icon: <FileText className="w-6 h-6" />, color: 'text-indigo-400', bg: 'bg-indigo-600/10' },
        { title: 'Matter & Its Properties — Lecture', category: 'Videos', size: '145 MB', type: 'MP4', date: 'Oct 10', icon: <Video className="w-6 h-6" />, color: 'text-netflix-red', bg: 'bg-netflix-red/10' },
        { title: 'Form 3 WAEC Syllabus 2026', category: 'Syllabi', size: '1.8 MB', type: 'PDF', date: 'Oct 08', icon: <Layers className="w-6 h-6" />, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        { title: 'Introduction to Genetics — Slides', category: 'Slides', size: '12 MB', type: 'PPTX', date: 'Oct 05', icon: <Presentation className="w-6 h-6" />, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        { title: 'Chemical Symbols Practice Bank', category: 'Question Banks', size: '0.9 MB', type: 'PDF', date: 'Oct 03', icon: <FileQuestion className="w-6 h-6" />, color: 'text-purple-400', bg: 'bg-purple-500/10' },
        { title: 'Water Cycle Interactive Guide', category: 'Learning Resources', size: '3.1 MB', type: 'PDF', date: 'Sep 28', icon: <FileText className="w-6 h-6" />, color: 'text-indigo-400', bg: 'bg-indigo-600/10' },
        { title: 'Ecosystems & Biodiversity Lecture', category: 'Videos', size: '220 MB', type: 'MP4', date: 'Sep 25', icon: <Video className="w-6 h-6" />, color: 'text-netflix-red', bg: 'bg-netflix-red/10' },
        { title: 'Mid-Term Revision Deck', category: 'Slides', size: '8.4 MB', type: 'PPTX', date: 'Sep 20', icon: <Presentation className="w-6 h-6" />, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    ];
    const filteredDirectives = activeDirectiveCategory === 'All' ? directives : directives.filter(d => d.category === activeDirectiveCategory);

    const assignments = [
        { title: 'Plant Reproduction Quiz', deadline: 'Today, 11:59 PM', urgency: 'Critical', xp: '150', link: '/student/quiz/1' },
        { title: 'Chemical Symbols Practice', deadline: 'Tomorrow', urgency: 'Medium', xp: '100', link: '/student/quiz/2' },
        { title: 'Matter & its Properties', deadline: '24 Oct', urgency: 'Low', xp: '50', link: '/student/quiz/3' },
    ];

    return (
        <div className="space-y-12 pb-20">
            {/* Upload Modal */}
            {showUpload && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
                    <div className="bg-[#111] border border-white/10 rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-black text-white tracking-tighter">Add to Library</h2>
                            <button onClick={() => setShowUpload(false)} className="p-2 text-slate-500 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Category selector */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-3">Category</label>
                            <div className="grid grid-cols-2 gap-3">
                                {(Object.keys(ICON_MAP) as LibraryCategory[]).map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setUploadCategory(cat)}
                                        className={`flex items-center gap-2 p-4 rounded-2xl border font-black text-xs transition-all ${uploadCategory === cat ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400' : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/20'}`}
                                    >
                                        {ICON_MAP[cat].icon} {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Title */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-3">Title</label>
                            <input
                                autoFocus
                                value={uploadTitle}
                                onChange={e => setUploadTitle(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleUpload()}
                                placeholder="e.g. My Genetics Notes"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-medium placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                            />
                        </div>

                        {/* Gap topic */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-3">Link to Gap Topic <span className="text-slate-700">(optional)</span></label>
                            <input
                                value={uploadGapTopic}
                                onChange={e => setUploadGapTopic(e.target.value)}
                                placeholder="e.g. Respiration, Algebra…"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-medium placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-3">Attach File <span className="text-slate-700">(optional)</span></label>
                            <input ref={fileRef} type="file" className="hidden" onChange={e => setUploadFileName(e.target.files?.[0]?.name ?? '')} />
                            <button
                                onClick={() => fileRef.current?.click()}
                                className="w-full flex items-center justify-center gap-2 py-4 border-2 border-dashed border-white/10 rounded-2xl text-slate-500 hover:border-indigo-500/40 hover:text-indigo-400 transition-all text-xs font-black uppercase tracking-widest"
                            >
                                <Upload className="w-4 h-4" />
                                {uploadFileName || 'Browse or Drop File'}
                            </button>
                        </div>

                        <div className="flex gap-4 pt-2">
                            <button onClick={() => setShowUpload(false)} className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 font-black text-xs uppercase tracking-widest hover:text-white transition-all">Cancel</button>
                            <button
                                onClick={handleUpload}
                                disabled={!uploadTitle.trim()}
                                className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                            >
                                Add to Library
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header / Billboard */}
            <div className="relative h-[300px] rounded-[3rem] overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/60 to-transparent z-10" />
                <img
                    src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-40"
                    alt="Class Banner"
                />
                <div className="absolute inset-0 z-20 p-12 flex flex-col justify-end">
                    <Link to="/student/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 text-xs font-black uppercase tracking-widest group/back">
                        <ArrowLeft className="w-4 h-4 group-hover/back:-translate-x-1 transition-transform" /> Back to Dashboard
                    </Link>
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-2xl bg-netflix-red flex items-center justify-center text-white shadow-xl shadow-netflix-red/20">
                            <BookOpen className="w-10 h-10" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-2 leading-none">{classData.name}</h1>
                            <div className="flex items-center gap-4 text-xs font-black text-slate-400 uppercase tracking-widest">
                                <span className="flex items-center gap-2"><Users className="w-4 h-4 text-netflix-red" /> {classData.students} Students</span>
                                <span className="w-1 h-1 bg-slate-700 rounded-full" />
                                <span className="text-netflix-red underline cursor-pointer">{classData.code}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-10">
                    {/* Tabs */}
                    <div className="flex gap-8 border-b border-white/5 px-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
                        {([
                            { id: 'feed', label: 'Class Feed', icon: <MessageSquare className="w-4 h-4" /> },
                            { id: 'directives', label: 'Faculty Directives', icon: <FileText className="w-4 h-4" /> },
                            { id: 'assignments', label: 'Active Tasks', icon: <ClipboardList className="w-4 h-4" /> },
                            { id: 'library', label: 'Personal Library', icon: <BookOpen className="w-4 h-4" /> },
                        ] as const).map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-3 pb-4 text-[10px] font-black uppercase tracking-widest transition-all relative ${activeTab === tab.id ? 'text-white' : 'text-slate-500 hover:text-white'}`}
                            >
                                {tab.icon}{tab.label}
                                {activeTab === tab.id && (
                                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-netflix-red rounded-full shadow-[0_0_10px_rgba(229,9,20,0.5)]" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* CLASS FEED */}
                    {activeTab === 'feed' && (
                        <div className="space-y-6 animate-in fade-in duration-500">
                            {feed.map(post => (
                                <div key={post.id} className="netflix-card p-8 group hover:border-white/10 transition-all border-white/5">
                                    <div className="flex items-start gap-6">
                                        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-netflix-red group-hover:text-white transition-all">
                                            {post.icon}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-lg font-black text-white group-hover:text-netflix-red transition-all uppercase tracking-tight">{post.title}</h3>
                                                <span className="text-[10px] font-bold text-slate-600 italic tracking-widest">{post.date}</span>
                                            </div>
                                            {post.content && <p className="text-slate-400 font-medium leading-relaxed mb-6">{post.content}</p>}
                                            <div className="flex gap-4">
                                                <button className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors">12 Comments</button>
                                                <button className="text-[10px] font-black text-netflix-red hover:underline uppercase tracking-widest transition-colors">View Details</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* FACULTY DIRECTIVES */}
                    {activeTab === 'directives' && (
                        <div className="space-y-8 animate-in fade-in duration-500">
                            <div className="bg-netflix-red/5 border border-netflix-red/10 p-6 rounded-3xl">
                                <h3 className="text-[10px] font-black text-netflix-red uppercase tracking-widest mb-1 flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4" /> Faculty Directives
                                </h3>
                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">All course content, resources, and materials posted by your teacher for this class.</p>
                            </div>
                            <div className="flex gap-3 flex-wrap">
                                {directiveCategories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveDirectiveCategory(cat)}
                                        className={`px-5 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${activeDirectiveCategory === cat ? 'bg-netflix-red text-white shadow-lg shadow-netflix-red/20' : 'bg-white/5 text-slate-500 border border-white/5 hover:border-white/20 hover:text-white'}`}
                                    >{cat}</button>
                                ))}
                            </div>
                            <div className="grid sm:grid-cols-2 gap-6">
                                {filteredDirectives.map((m, i) => (
                                    <div key={i} className="netflix-card p-8 group border-white/5 hover:border-white/10 transition-all">
                                        <div className="flex items-center justify-between mb-6">
                                            <div className={`w-12 h-12 rounded-xl ${m.bg} flex items-center justify-center ${m.color} group-hover:scale-110 transition-all`}>{m.icon}</div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest border border-white/5 px-2 py-1 rounded">{m.category}</span>
                                                <button className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-slate-500 hover:text-white transition-all" onClick={() => alert(`Downloading ${m.title}`)}>
                                                    <Download className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                        <h3 className="text-sm font-black text-white mb-2 tracking-tight group-hover:text-netflix-red transition-colors">{m.title}</h3>
                                        <div className="flex items-center gap-3 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">
                                            <span>{m.type}</span><span className="w-1 h-1 bg-slate-800 rounded-full" /><span>{m.size}</span><span className="w-1 h-1 bg-slate-800 rounded-full" /><span>{m.date}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* ASSIGNMENTS */}
                    {activeTab === 'assignments' && (
                        <div className="space-y-6 animate-in fade-in duration-500">
                            {assignments.map((a, i) => (
                                <div key={i} className="netflix-card p-8 group border-white/5 hover:border-white/10 transition-all flex items-center justify-between">
                                    <div className="flex items-center gap-8">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black ${a.urgency === 'Critical' ? 'bg-netflix-red/20 text-netflix-red shadow-[0_0_20px_rgba(229,9,20,0.1)]' : 'bg-white/5 text-slate-500'}`}>
                                            <ClipboardList className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-1 group-hover:text-netflix-red transition-all">{a.title}</h3>
                                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Due: {a.deadline}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-10">
                                        <div className="text-right hidden sm:block">
                                            <div className="text-sm font-black text-white underline decoration-netflix-red decoration-2">{a.xp} XP</div>
                                            <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Reward</div>
                                        </div>
                                        <Link to={a.link} className="netflix-button-primary py-3 px-8 text-[10px]">OPEN TASK</Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* PERSONAL LIBRARY */}
                    {activeTab === 'library' && (
                        <div className="space-y-8 animate-in fade-in duration-500">
                            <div className="bg-indigo-600/5 border border-indigo-500/10 p-6 rounded-3xl flex items-center justify-between">
                                <div>
                                    <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                                        <Sparkles className="w-4 h-4" /> Personal Library
                                    </h3>
                                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{libraryItems.length} items · Your slides, questions, notes, and practice sets.</p>
                                </div>
                                <button
                                    onClick={() => setShowUpload(true)}
                                    className="flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
                                >
                                    <Plus className="w-4 h-4" /> Add Resource
                                </button>
                            </div>

                            {/* Category pills */}
                            <div className="flex gap-3 flex-wrap">
                                {(['All', 'My Slides', 'My Questions', 'My Notes', 'Practice Sets'] as const).map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveLibraryCategory(cat)}
                                        className={`px-5 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${activeLibraryCategory === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 text-slate-500 border border-white/5 hover:border-white/20 hover:text-white'}`}
                                    >{cat} {cat !== 'All' && <span className="opacity-50">({libraryItems.filter(i => i.category === cat).length})</span>}</button>
                                ))}
                            </div>

                            <div className="space-y-4">
                                {filteredLibrary.length === 0 && (
                                    <div className="text-center py-16 space-y-4">
                                        <div className="text-4xl">📚</div>
                                        <p className="text-slate-700 text-xs font-black uppercase tracking-widest">No items here yet.</p>
                                        <button onClick={() => setShowUpload(true)} className="text-indigo-400 text-xs font-black uppercase tracking-widest hover:text-indigo-300 transition-colors underline">
                                            Add your first resource
                                        </button>
                                    </div>
                                )}
                                {filteredLibrary.map(item => (
                                    <div key={item.id} className="netflix-card p-6 group border-white/5 hover:border-indigo-500/20 transition-all flex items-center justify-between">
                                        <div className="flex items-center gap-6 flex-1 min-w-0">
                                            <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all`}>
                                                {item.icon}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                {editingId === item.id ? (
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            autoFocus
                                                            value={editingTitle}
                                                            onChange={e => setEditingTitle(e.target.value)}
                                                            onKeyDown={e => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') setEditingId(null); }}
                                                            className="flex-1 bg-white/10 border border-indigo-500/40 rounded-lg px-3 py-2 text-white text-sm font-medium focus:outline-none"
                                                        />
                                                        <button onClick={saveEdit} className="p-2 text-indigo-400 hover:text-white transition-colors"><Check className="w-4 h-4" /></button>
                                                        <button onClick={() => setEditingId(null)} className="p-2 text-slate-500 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
                                                    </div>
                                                ) : (
                                                    <h3 className="text-sm font-black text-white group-hover:text-indigo-400 transition-colors tracking-tight truncate">{item.title}</h3>
                                                )}
                                                <div className="flex items-center gap-3 text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">
                                                    <span>{item.category}</span>
                                                    <span className="w-1 h-1 bg-slate-800 rounded-full" />
                                                    <span>{item.type}</span>
                                                    <span className="w-1 h-1 bg-slate-800 rounded-full" />
                                                    <span>{item.date}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {/* Practice shortcut */}
                                            <button
                                                title="Practice this topic"
                                                onClick={() => navigate(`/student/practice?topic=${encodeURIComponent(item.title)}`)}
                                                className="flex items-center gap-1 px-3 py-2 bg-netflix-red/10 border border-netflix-red/20 text-netflix-red rounded-xl hover:bg-netflix-red hover:text-white transition-all text-[9px] font-black uppercase tracking-widest"
                                            >
                                                <Play className="w-3 h-3" /> Practice
                                            </button>
                                            <button onClick={() => startEdit(item)} className="p-2 text-slate-500 hover:text-indigo-400 transition-colors rounded-lg hover:bg-indigo-500/10">
                                                <Edit3 className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => { }} className="p-2 text-slate-500 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                                                <Download className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDelete(item.id)} className="p-2 text-slate-500 hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Interactive Gizmos */}
                            <div>
                                <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6 px-2">Interactive Gizmos</h3>
                                <div className="space-y-4">
                                    {[
                                        { title: 'Interactive Periodic Table', sub: 'Matter Explorer', icon: <Sparkles className="w-5 h-5 text-amber-400" /> },
                                        { title: 'Virtual Circuit Lab', sub: 'Electricity Systems', icon: <Zap className="w-5 h-5 text-netflix-red" /> },
                                        { title: 'Ecosystem Simulator', sub: 'Cycles & Life', icon: <Brain className="w-5 h-5 text-indigo-400" /> },
                                        { title: 'Density Lab Gizmo', sub: 'Practical Matter', icon: <Target className="w-5 h-5 text-emerald-400" /> },
                                    ].map((gizmo, i) => (
                                        <button key={i} className="w-full bg-black/40 p-5 rounded-3xl border border-white/5 hover:border-indigo-500/30 transition-all cursor-pointer group flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">{gizmo.icon}</div>
                                                <div>
                                                    <div className="text-xs font-black text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{gizmo.title}</div>
                                                    <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-0.5">{gizmo.sub}</div>
                                                </div>
                                            </div>
                                            <div className="px-3 py-1.5 bg-indigo-500/10 rounded-xl">
                                                <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest">LAUNCH</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                    {/* Teacher Spotlight */}
                    <div className="netflix-card p-10 border-netflix-red/20 shadow-[-20px_20px_80px_rgba(229,9,20,0.05)] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 scale-150 rotate-12 transition-transform group-hover:scale-[1.7]">
                            <Sparkles className="w-24 h-24 text-netflix-red" />
                        </div>
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-24 h-24 rounded-[2rem] overflow-hidden mb-6 outline outline-4 outline-white/5 ring-2 ring-netflix-red ring-offset-4 ring-offset-netflix-black scale-110">
                                <img src={classData.teacherImage} className="w-full h-full object-cover" alt="Teacher" />
                            </div>
                            <h3 className="text-2xl font-black text-white uppercase tracking-tighter leading-none mb-2">{classData.teacher}</h3>
                            <p className="text-[10px] font-black text-netflix-red uppercase tracking-[0.4em] mb-10">Class Facilitator</p>
                            <div className="grid grid-cols-2 gap-4 w-full">
                                <div className="bg-white/5 p-4 rounded-2xl">
                                    <div className="text-lg font-black text-white">4.8</div>
                                    <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Mastery Rate</div>
                                </div>
                                <div className="bg-white/5 p-4 rounded-2xl">
                                    <div className="text-lg font-black text-white">3h</div>
                                    <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Response Time</div>
                                </div>
                            </div>
                            <button className="w-full mt-10 py-5 bg-white text-black rounded-3xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-netflix-red hover:text-white transition-all flex items-center justify-center gap-3">
                                <MessageSquare className="w-4 h-4" /> Message Teacher
                            </button>
                        </div>
                    </div>

                    {/* Class Schedule */}
                    <div className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 shadow-2xl space-y-8">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-black text-white uppercase tracking-tighter flex items-center gap-3">
                                <Calendar className="w-5 h-5 text-indigo-400" /> In Session
                            </h3>
                            <div className="w-2 h-2 rounded-full bg-netflix-red animate-pulse" />
                        </div>
                        <div className="space-y-6">
                            {[
                                { time: '08:30 AM', sub: 'Diversity of Matter', status: 'Live now' },
                                { time: '10:15 AM', sub: 'Cycles of Life', status: 'Upcoming' },
                                { time: '01:00 PM', sub: 'Chemical Reactions', status: 'Final Stage' },
                            ].map((s, i) => (
                                <div key={i} className="flex gap-6 group cursor-pointer">
                                    <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest pt-1">{s.time}</div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-black text-white group-hover:text-netflix-red transition-colors tracking-tight">{s.sub}</h4>
                                        <p className={`text-[8px] font-black uppercase tracking-[0.2em] ${s.status === 'Live now' ? 'text-netflix-red' : 'text-slate-700'}`}>{s.status}</p>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-slate-800 group-hover:text-white transition-transform group-hover:translate-x-1" />
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-4 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                            Full Class Schedule
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
