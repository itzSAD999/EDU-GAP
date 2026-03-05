import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, AlertCircle, FileDown, ShieldCheck, TrendingUp, Activity, CheckCircle2, XCircle } from 'lucide-react';
import { STUDENTS, CLASSES, TEACHERS } from '../../data/mockData';

interface PendingTeacher { id: number; name: string; initials: string; subject: string; }

export default function AdminDashboard() {
    const [pending, setPending] = useState<PendingTeacher[]>([
        { id: 1, name: 'Evans Osei', initials: 'EO', subject: 'Mathematics' },
        { id: 2, name: 'Mary Ayitey', initials: 'MA', subject: 'Physics' },
    ]);
    const [approved, setApproved] = useState<number[]>([]);
    const [denied, setDenied] = useState<number[]>([]);
    const [toast, setToast] = useState<string | null>(null);

    const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

    const approve = (t: PendingTeacher) => {
        setApproved(prev => [...prev, t.id]);
        showToast(`✓ ${t.name} approved — access granted`);
    };
    const deny = (t: PendingTeacher) => {
        setDenied(prev => [...prev, t.id]);
        showToast(`✗ ${t.name} denied — request rejected`);
    };
    const dismiss = (id: number) => setPending(prev => prev.filter(t => t.id !== id));

    const highRisk = STUDENTS.filter(s => s.riskLevel === 'High').length;
    const avgMastery = Math.round(CLASSES.reduce((s, c) => s + c.avgMastery, 0) / CLASSES.length);

    const gapTrends = [
        { name: 'Mathematics — Algebra', score: 42, color: 'bg-red-500' },
        { name: 'Science — Respiration', score: 55, color: 'bg-amber-500' },
        { name: 'English — Grammar', score: 78, color: 'bg-emerald-500' },
    ];

    return (
        <div className="space-y-8 pb-12">
            {/* Toast */}
            {toast && (
                <div className="fixed top-6 right-6 z-50 bg-netflix-gray border border-white/10 text-white text-sm font-black px-6 py-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300">
                    {toast}
                </div>
            )}

            {/* Header Billboard */}
            <div className="relative h-64 rounded-[2.5rem] overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/80 to-transparent z-10" />
                <img
                    src="https://images.unsplash.com/photo-1523050853064-8521a20839e2?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-1000"
                    alt="School Overview"
                />
                <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
                    <div className="flex items-center gap-2 text-netflix-red mb-2">
                        <ShieldCheck className="w-5 h-5" />
                        <span className="text-xs font-black uppercase tracking-[0.2em]">Root Administration</span>
                    </div>
                    <h1 className="text-4xl font-black text-white mb-2">School-wide Overview</h1>
                    <p className="text-slate-300 max-w-xl font-medium">
                        Monitoring {STUDENTS.length} students and {TEACHERS.length} teachers across Lincoln High.
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Active Students', val: STUDENTS.length.toString(), badge: '+2.4%', badgeColor: 'text-emerald-400 bg-emerald-400/10', icon: <Users className="w-6 h-6" />, iconColor: 'text-primary-400' },
                    { label: 'Classes Running', val: CLASSES.length.toString(), badge: '+12%', badgeColor: 'text-emerald-400 bg-emerald-400/10', icon: <BookOpen className="w-6 h-6" />, iconColor: 'text-indigo-400' },
                    { label: 'Avg Mastery', val: `${avgMastery}%`, badge: null, badgeColor: '', icon: <TrendingUp className="w-6 h-6" />, iconColor: 'text-emerald-400' },
                    { label: 'At-Risk Students', val: highRisk.toString(), badge: null, badgeColor: '', icon: <AlertCircle className="w-6 h-6" />, iconColor: 'text-netflix-red' },
                ].map((stat, i) => (
                    <div key={i} className={`netflix-card p-6 group ${i === 3 ? 'border-netflix-red/30' : ''}`}>
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${stat.iconColor}`}>
                                {stat.icon}
                            </div>
                            {stat.badge && (
                                <span className={`flex items-center gap-1 text-[10px] font-black ${stat.badgeColor} px-2 py-1 rounded-lg`}>
                                    {stat.badge}
                                </span>
                            )}
                        </div>
                        <div className="text-3xl font-black text-white">{stat.val}</div>
                        <div className={`text-xs font-black uppercase tracking-widest mt-1 ${i === 3 ? 'text-netflix-red' : 'text-slate-500'}`}>{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Gap Trends */}
                <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-black text-white flex items-center gap-2 uppercase tracking-tighter">
                            <Activity className="w-6 h-6 text-netflix-red" /> Gap Trends
                        </h2>
                        <Link to="/admin/reports" className="text-xs font-black text-netflix-red hover:underline uppercase tracking-widest">Full Report</Link>
                    </div>
                    <div className="space-y-6">
                        {gapTrends.map((item, i) => (
                            <div key={i} className="group">
                                <div className="flex justify-between items-end mb-2">
                                    <p className="text-sm font-black text-slate-300 group-hover:text-white transition-colors">{item.name}</p>
                                    <p className="text-xs font-black text-slate-500">{item.score}% Mastery</p>
                                </div>
                                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full transition-all duration-1000 ${item.color}`} style={{ width: `${item.score}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pending Teacher Approvals */}
                <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-black text-white uppercase tracking-tighter">Pending Approvals</h2>
                        {pending.filter(t => !approved.includes(t.id) && !denied.includes(t.id)).length > 0 && (
                            <span className="bg-netflix-red text-white text-[10px] font-black px-2 py-1 rounded">
                                {pending.filter(t => !approved.includes(t.id) && !denied.includes(t.id)).length} PENDING
                            </span>
                        )}
                    </div>

                    <div className="space-y-4">
                        {pending.map(t => {
                            const isApproved = approved.includes(t.id);
                            const isDenied = denied.includes(t.id);
                            const resolved = isApproved || isDenied;
                            return (
                                <div key={t.id} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${isApproved ? 'bg-emerald-500/5 border-emerald-500/20' : isDenied ? 'bg-red-500/5 border-red-500/20' : 'bg-white/5 border-white/5 group hover:bg-white/10'}`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-black text-white border transition-transform ${resolved ? 'bg-slate-800 border-white/5' : 'bg-slate-800 border-white/10 group-hover:scale-105'}`}>
                                            {t.initials}
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-white">{t.name}</p>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.subject} · Teacher Registration</p>
                                        </div>
                                    </div>
                                    {!resolved ? (
                                        <div className="flex gap-2">
                                            <button onClick={() => deny(t)} className="text-[10px] font-black uppercase text-slate-500 hover:text-red-400 transition-colors px-2">Deny</button>
                                            <button onClick={() => approve(t)} className="bg-white text-black px-4 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-emerald-400 transition-all">Approve</button>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            {isApproved
                                                ? <span className="flex items-center gap-1 text-[10px] font-black text-emerald-400"><CheckCircle2 className="w-4 h-4" /> Approved</span>
                                                : <span className="flex items-center gap-1 text-[10px] font-black text-red-400"><XCircle className="w-4 h-4" /> Denied</span>
                                            }
                                            <button onClick={() => dismiss(t.id)} className="p-1 text-slate-700 hover:text-white transition-colors"><XCircle className="w-3 h-3" /></button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {pending.filter(t => !approved.includes(t.id) && !denied.includes(t.id)).length === 0 && pending.every(t => approved.includes(t.id) || denied.includes(t.id)) && (
                            <div className="text-center py-8 text-slate-700 text-xs font-black uppercase tracking-widest">
                                All requests resolved ✓
                            </div>
                        )}
                    </div>

                    <button className="w-full mt-10 bg-white/5 border border-white/10 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                        <FileDown className="w-4 h-4" /> Download All Pending Data
                    </button>
                </div>
            </div>
        </div>
    );
}
