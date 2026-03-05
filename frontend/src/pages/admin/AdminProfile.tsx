import { useState } from 'react';
import { User, Mail, Shield, Camera, Save, Bell, Lock, Settings, BarChart3, AlertTriangle } from 'lucide-react';

export default function AdminProfile() {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState('Dr. Kofi Asante');
    const [email, setEmail] = useState('k.asante@lincolnhigh.edu');
    const [title, setTitle] = useState('School Administrator');
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setIsEditing(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const stats = [
        { label: 'Total Teachers', value: '28', color: 'text-indigo-400' },
        { label: 'Active Students', value: '1,240', color: 'text-emerald-400' },
        { label: 'Active Classes', value: '34', color: 'text-amber-400' },
        { label: 'System Health', value: '99.8%', color: 'text-netflix-red' },
    ];

    const notifications = [
        { title: 'Teacher Activity Reports', desc: 'Weekly digest of teacher quiz and class activity.' },
        { title: 'System Alerts', desc: 'Critical platform errors or downtime warnings.' },
        { title: 'Student Risk Flags', desc: 'Students identified as high-risk across all classes.' },
        { title: 'Platform Updates', desc: 'New EduGap features and version releases.' },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            {/* Header Card */}
            <div className="bg-netflix-gray rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
                <div className="h-36 bg-gradient-to-r from-slate-900 via-slate-800 to-netflix-black relative overflow-hidden border-b border-white/5">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-5" />
                    <div className="absolute top-1/2 left-10 -translate-y-1/2 flex items-center gap-3">
                        <Shield className="w-8 h-8 text-white/10" />
                        <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Secure Admin Session</span>
                    </div>
                    <div className="absolute bottom-4 right-6">
                        <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Lincoln High School</span>
                    </div>
                </div>

                <div className="px-8 pb-8">
                    <div className="relative flex justify-between items-end -mt-12 mb-6">
                        <div className="relative">
                            <div className="w-28 h-28 rounded-[1.75rem] bg-netflix-black p-1 shadow-2xl border border-white/10">
                                <div className="w-full h-full rounded-[1.5rem] bg-slate-800 flex items-center justify-center text-4xl font-black text-slate-300 border border-white/5">
                                    {name.charAt(0)}
                                </div>
                            </div>
                            <button className="absolute bottom-2 right-2 p-2 bg-white/10 text-white rounded-xl shadow-lg hover:bg-white/20 transition-all">
                                <Camera className="w-3.5 h-3.5" />
                            </button>
                        </div>
                        <button
                            onClick={isEditing ? handleSave : () => setIsEditing(true)}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all border ${isEditing ? 'bg-white text-black border-white' : 'bg-white/5 text-slate-400 border-white/10 hover:border-white/20 hover:text-white'}`}
                        >
                            {isEditing ? <><Save className="w-4 h-4" /> Save Profile</> : 'Edit Profile'}
                        </button>
                    </div>

                    {saved && (
                        <div className="mb-4 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs font-black uppercase tracking-widest text-center">
                            Profile updated successfully ✓
                        </div>
                    )}

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-6">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h1 className="text-3xl font-black text-white italic tracking-tighter">{name}</h1>
                                    <span className="text-[10px] bg-white/10 text-slate-300 border border-white/10 px-3 py-1 rounded-lg font-black uppercase tracking-widest">Admin</span>
                                </div>
                                <p className="text-slate-500 text-xs font-black uppercase tracking-widest">{title} • Root Access</p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                                    <div className="relative group">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
                                        <input
                                            type="text"
                                            readOnly={!isEditing}
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className={`w-full pl-12 pr-4 py-3 bg-black/40 border rounded-xl outline-none transition-all font-bold text-white text-sm ${isEditing ? 'border-white/30 ring-2 ring-white/10' : 'border-white/5'}`}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
                                        <input
                                            type="email"
                                            readOnly={!isEditing}
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className={`w-full pl-12 pr-4 py-3 bg-black/40 border rounded-xl outline-none transition-all font-bold text-white text-sm ${isEditing ? 'border-white/30 ring-2 ring-white/10' : 'border-white/5'}`}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1 sm:col-span-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Position / Title</label>
                                    <div className="relative group">
                                        <Settings className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
                                        <input
                                            type="text"
                                            readOnly={!isEditing}
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            className={`w-full pl-12 pr-4 py-3 bg-black/40 border rounded-xl outline-none transition-all font-bold text-white text-sm ${isEditing ? 'border-white/30 ring-2 ring-white/10' : 'border-white/5'}`}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Security Panel */}
                        <div className="space-y-4">
                            <div className="bg-black/40 p-5 rounded-2xl border border-white/5">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Shield className="w-4 h-4 text-white/40" /> Account Security
                                </h3>
                                <div className="space-y-2">
                                    <button className="w-full flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl hover:border-white/20 transition-all group text-left">
                                        <span className="text-xs font-bold text-slate-400 group-hover:text-white">Change Password</span>
                                        <Lock className="w-4 h-4 text-slate-600" />
                                    </button>
                                    <button className="w-full flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl hover:border-white/20 transition-all group text-left">
                                        <span className="text-xs font-bold text-slate-400 group-hover:text-white">Two-Factor Auth</span>
                                        <Shield className="w-4 h-4 text-slate-600" />
                                    </button>
                                    <button className="w-full flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl hover:border-white/20 transition-all group text-left">
                                        <span className="text-xs font-bold text-slate-400 group-hover:text-white">Active Sessions</span>
                                        <AlertTriangle className="w-4 h-4 text-slate-600" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* System Stats */}
            <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
                <h2 className="text-xl font-black text-white italic tracking-tighter uppercase mb-6 flex items-center gap-3">
                    <BarChart3 className="w-6 h-6 text-slate-400" /> Institution Overview
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-black/40 p-6 rounded-2xl border border-white/5 text-center">
                            <div className={`text-3xl font-black italic tracking-tighter mb-2 ${stat.color}`}>{stat.value}</div>
                            <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Notification Preferences */}
            <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
                <h2 className="text-xl font-black text-white italic tracking-tighter uppercase mb-6 flex items-center gap-3">
                    <Bell className="w-6 h-6 text-slate-400" /> Notification Preferences
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    {notifications.map((pref, idx) => (
                        <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5">
                            <div className="relative inline-flex items-center cursor-pointer mt-1">
                                <input type="checkbox" defaultChecked className="sr-only peer" id={`notif-a-${idx}`} />
                                <label htmlFor={`notif-a-${idx}`} className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-600 cursor-pointer" />
                            </div>
                            <div>
                                <div className="font-black text-white text-sm">{pref.title}</div>
                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">{pref.desc}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
