import { useState } from 'react';
import {
    Users, Search, ShieldCheck, XCircle, UserPlus,
    Activity, TrendingUp, ShieldAlert, CheckCircle2,
    MoreVertical, X, Mail, Send
} from 'lucide-react';
import { TEACHERS, STUDENTS, CLASSES } from '../../data/mockData';

type Status = 'Active' | 'Pending' | 'Inactive';

interface Teacher {
    id: number;
    name: string;
    email: string;
    subject: string;
    status: Status;
    classes: number;
    performance: number;
    initial: string;
}

export default function TeacherManagement() {
    const [teachers, setTeachers] = useState<Teacher[]>([
        { id: 1, name: TEACHERS[0].name, email: TEACHERS[0].email, subject: TEACHERS[0].subject, status: 'Active', classes: 2, performance: TEACHERS[0].avgMastery, initial: TEACHERS[0].name.slice(0, 2).toUpperCase() },
        { id: 2, name: TEACHERS[1].name, email: TEACHERS[1].email, subject: TEACHERS[1].subject, status: 'Active', classes: 1, performance: TEACHERS[1].avgMastery, initial: TEACHERS[1].name.slice(0, 2).toUpperCase() },
        { id: 3, name: TEACHERS[2].name, email: TEACHERS[2].email, subject: TEACHERS[2].subject, status: 'Active', classes: 1, performance: TEACHERS[2].avgMastery, initial: TEACHERS[2].name.slice(0, 2).toUpperCase() },
        { id: 4, name: 'Evans Osei', email: 'evans.o@lincoln.edu.gh', subject: 'Mathematics', status: 'Pending', classes: 0, performance: 0, initial: 'EO' },
        { id: 5, name: 'Mary Ayitey', email: 'mary.a@lincoln.edu.gh', subject: 'Physics', status: 'Pending', classes: 0, performance: 0, initial: 'MA' },
    ]);

    const [search, setSearch] = useState('');
    const [menuId, setMenuId] = useState<number | null>(null);
    const [showInvite, setShowInvite] = useState(false);
    const [inviteEmail, setInviteEmail] = useState('');
    const [inviteSent, setInviteSent] = useState(false);
    const [toast, setToast] = useState<string | null>(null);

    const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

    const setStatus = (id: number, status: Status) => {
        setTeachers(prev => prev.map(t => t.id === id ? { ...t, status } : t));
        setMenuId(null);
        showToast(status === 'Active' ? '✓ Teacher approved' : status === 'Inactive' ? '✗ Teacher deactivated' : '');
    };

    const sendInvite = () => {
        if (!inviteEmail.trim()) return;
        setInviteSent(true);
        showToast(`✓ Invitation sent to ${inviteEmail}`);
        setTimeout(() => { setShowInvite(false); setInviteEmail(''); setInviteSent(false); }, 1500);
    };

    const filtered = teachers.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.subject.toLowerCase().includes(search.toLowerCase()) ||
        t.email.toLowerCase().includes(search.toLowerCase())
    );

    const activeCount = teachers.filter(t => t.status === 'Active').length;
    const pendingCount = teachers.filter(t => t.status === 'Pending').length;
    const avgPerf = Math.round(teachers.filter(t => t.performance > 0).reduce((s, t) => s + t.performance, 0) / (teachers.filter(t => t.performance > 0).length || 1));

    return (
        <div className="space-y-12 pb-20">
            {/* Toast */}
            {toast && (
                <div className="fixed top-6 right-6 z-50 bg-netflix-gray border border-white/10 text-white text-sm font-black px-6 py-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300">
                    {toast}
                </div>
            )}

            {/* Invite Modal */}
            {showInvite && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
                    <div className="bg-[#111] border border-white/10 rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-black text-white tracking-tighter">Invite Faculty</h2>
                            <button onClick={() => setShowInvite(false)} className="p-2 text-slate-500 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
                        </div>
                        <p className="text-slate-500 text-sm font-medium">An invitation link will be emailed to the teacher. They'll register and appear as Pending.</p>
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-3">Teacher Email</label>
                            <div className="flex items-center bg-white/5 border border-white/10 rounded-xl overflow-hidden focus-within:border-netflix-red/50">
                                <Mail className="w-4 h-4 text-slate-500 ml-4" />
                                <input
                                    autoFocus
                                    value={inviteEmail}
                                    onChange={e => setInviteEmail(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && sendInvite()}
                                    placeholder="teacher@school.edu.gh"
                                    className="flex-1 bg-transparent px-4 py-3 text-white text-sm font-medium placeholder:text-slate-600 focus:outline-none"
                                />
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <button onClick={() => setShowInvite(false)} className="flex-1 py-4 bg-white/5 border border-white/10 text-slate-400 rounded-2xl font-black text-xs uppercase tracking-widest hover:text-white transition-all">Cancel</button>
                            <button
                                onClick={sendInvite}
                                disabled={!inviteEmail.trim() || inviteSent}
                                className="flex-1 flex items-center justify-center gap-2 py-4 bg-netflix-red text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-700 disabled:opacity-40 transition-all"
                            >
                                {inviteSent ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                                {inviteSent ? 'Sent!' : 'Send Invite'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-netflix-red -translate-y-8 translate-x-8">
                    <Users className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 text-netflix-red mb-4">
                        <ShieldAlert className="w-5 h-5" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Faculty Governance</span>
                    </div>
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">Teacher <span className="text-netflix-red">Management</span></h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Enroll educators, monitor performance tiers, and control platform access.</p>
                </div>
                <button
                    onClick={() => setShowInvite(true)}
                    className="flex-1 md:flex-none netflix-button-primary py-4 px-8 text-[10px] bg-netflix-red shadow-netflix-red/20 shadow-xl relative z-10"
                >
                    <UserPlus className="w-4 h-4" /> INVITE FACULTY
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 px-4">
                {[
                    { label: 'Total Faculty', val: teachers.length.toString(), icon: <Users />, color: 'text-indigo-400' },
                    { label: 'Avg Performance', val: `${avgPerf}%`, icon: <TrendingUp />, color: 'text-emerald-400' },
                    { label: 'Active Now', val: activeCount.toString(), icon: <Activity />, color: 'text-netflix-red' },
                    { label: 'Pending Approval', val: pendingCount.toString(), icon: <ShieldCheck />, color: 'text-amber-400' },
                ].map((stat, i) => (
                    <div key={i} className="netflix-card p-8 border-white/5 hover:scale-105 transition-all">
                        <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${stat.color}`}>{stat.icon}</div>
                        <div className="text-4xl font-black text-white tracking-tighter">{stat.val}</div>
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Faculty Directory */}
            <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl overflow-hidden">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic">Faculty Directory</h2>
                    <div className="flex bg-black px-6 py-2 rounded-full border border-white/5">
                        <Search className="w-4 h-4 text-slate-500 my-auto mr-4" />
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search teachers..."
                            className="bg-transparent border-none focus:ring-0 text-xs text-white placeholder:text-slate-700 w-48 font-black uppercase tracking-widest"
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="text-slate-600 hover:text-white ml-2 transition-colors">
                                <X className="w-3 h-3" />
                            </button>
                        )}
                    </div>
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-12 text-slate-700 text-xs font-black uppercase tracking-widest">No teachers match "{search}"</div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] italic">
                            <tr>
                                <th className="pb-6 pl-4">Educator</th>
                                <th className="pb-6">Subject</th>
                                <th className="pb-6">Performance</th>
                                <th className="pb-6">Status</th>
                                <th className="pb-6 pr-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filtered.map(teacher => (
                                <tr key={teacher.id} className="group hover:bg-white/5 transition-all duration-300 relative">
                                    <td className="py-8 pl-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-black border border-white/10 flex items-center justify-center font-black text-white text-lg group-hover:scale-110 transition-transform">
                                                {teacher.initial}
                                            </div>
                                            <div>
                                                <div className="font-black text-white uppercase tracking-tighter text-lg">{teacher.name}</div>
                                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{teacher.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-8">
                                        <span className="text-xs font-black text-slate-300 uppercase tracking-widest italic">{teacher.subject}</span>
                                    </td>
                                    <td className="py-8">
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1 w-24 bg-white/5 h-1.5 rounded-full overflow-hidden">
                                                <div className={`h-full rounded-full ${teacher.performance > 70 ? 'bg-emerald-500' : teacher.performance > 0 ? 'bg-amber-500' : 'bg-white/10'}`} style={{ width: `${teacher.performance}%` }} />
                                            </div>
                                            <span className="text-[10px] font-black text-white">{teacher.performance > 0 ? `${teacher.performance}%` : '—'}</span>
                                        </div>
                                    </td>
                                    <td className="py-8">
                                        <span className={`text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest ${teacher.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' :
                                                teacher.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' :
                                                    'bg-white/5 text-slate-500'
                                            }`}>{teacher.status}</span>
                                    </td>
                                    <td className="py-8 pr-4 text-right relative">
                                        <div className="flex justify-end gap-2">
                                            {teacher.status === 'Pending' && (
                                                <button onClick={() => setStatus(teacher.id, 'Active')} className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-[10px] font-black uppercase hover:bg-emerald-500 hover:text-white transition-all">
                                                    Approve
                                                </button>
                                            )}
                                            {teacher.status === 'Active' && (
                                                <button onClick={() => setStatus(teacher.id, 'Inactive')} className="p-3 bg-white/5 rounded-xl text-slate-500 hover:text-netflix-red hover:bg-netflix-red/10 transition-colors">
                                                    <XCircle className="w-5 h-5" />
                                                </button>
                                            )}
                                            {teacher.status === 'Inactive' && (
                                                <button onClick={() => setStatus(teacher.id, 'Active')} className="px-4 py-2 bg-white/5 border border-white/10 text-slate-400 rounded-xl text-[10px] font-black uppercase hover:text-white transition-all">
                                                    Re-activate
                                                </button>
                                            )}
                                            <button className="p-3 bg-white/5 rounded-xl text-slate-500 hover:text-white transition-colors" onClick={() => setMenuId(menuId === teacher.id ? null : teacher.id)}>
                                                <MoreVertical className="w-5 h-5" />
                                            </button>
                                        </div>
                                        {menuId === teacher.id && (
                                            <div className="absolute right-4 top-16 z-20 bg-[#1a1a1a] border border-white/10 rounded-2xl p-2 shadow-2xl min-w-[140px] animate-in fade-in slide-in-from-top-2 duration-200">
                                                <button className="w-full text-left px-4 py-3 text-xs font-black text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all uppercase tracking-widest">View Profile</button>
                                                <button className="w-full text-left px-4 py-3 text-xs font-black text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all uppercase tracking-widest">Send Message</button>
                                                <button onClick={() => setStatus(teacher.id, 'Inactive')} className="w-full text-left px-4 py-3 text-xs font-black text-red-400 hover:text-white hover:bg-red-500/10 rounded-xl transition-all uppercase tracking-widest">Deactivate</button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
