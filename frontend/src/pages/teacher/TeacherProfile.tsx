import { useState } from 'react';
import { User, Mail, Shield, Camera, Save, Bell, Lock, BookOpen, Users, Award } from 'lucide-react';

export default function TeacherProfile() {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState('Ms. Abena Mensah');
    const [email, setEmail] = useState('a.mensah@lincolnhigh.edu');
    const [department, setDepartment] = useState('Science & Technology');
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setIsEditing(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const classes = [
        { name: 'Form 2A – Integrated Science', students: 42, avgMastery: 68 },
        { name: 'Form 3B – Core Mathematics', students: 38, avgMastery: 55 },
    ];

    const notifications = [
        { title: 'Student Submissions', desc: 'When a student completes an assigned quiz.' },
        { title: 'Gap Alerts', desc: 'Critical learning gaps detected in your classes.' },
        { title: 'Weekly Class Reports', desc: 'Summary of class-wide mastery and risk flags.' },
        { title: 'Platform Updates', desc: 'New features and EduGap improvements.' },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            {/* Header Card */}
            <div className="bg-netflix-gray rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
                <div className="h-36 bg-gradient-to-r from-netflix-red/80 via-netflix-red to-rose-800 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
                    <div className="absolute bottom-4 right-6">
                        <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em]">Lincoln High School</span>
                    </div>
                </div>
                <div className="px-8 pb-8">
                    <div className="relative flex justify-between items-end -mt-14 mb-6">
                        <div className="relative">
                            <div className="w-28 h-28 rounded-[1.75rem] bg-netflix-black p-1 shadow-2xl border border-white/10">
                                <div className="w-full h-full rounded-[1.5rem] bg-netflix-red/20 flex items-center justify-center text-4xl font-black text-netflix-red border border-netflix-red/20">
                                    {name.charAt(0)}
                                </div>
                            </div>
                            <button className="absolute bottom-2 right-2 p-2 bg-netflix-red text-white rounded-xl shadow-lg hover:bg-netflix-red/80 transition-all">
                                <Camera className="w-3.5 h-3.5" />
                            </button>
                        </div>
                        <button
                            onClick={isEditing ? handleSave : () => setIsEditing(true)}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all border ${isEditing ? 'bg-netflix-red text-white border-netflix-red shadow-lg shadow-netflix-red/20' : 'bg-white/5 text-slate-400 border-white/10 hover:border-white/20 hover:text-white'}`}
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
                                    <span className="text-[10px] bg-netflix-red/10 text-netflix-red border border-netflix-red/20 px-3 py-1 rounded-lg font-black uppercase tracking-widest">Educator</span>
                                </div>
                                <p className="text-slate-500 text-xs font-black uppercase tracking-widest">{department} • Form Teacher</p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                                    <div className="relative group">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-hover:text-netflix-red transition-colors" />
                                        <input
                                            type="text"
                                            readOnly={!isEditing}
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className={`w-full pl-12 pr-4 py-3 bg-black/40 border rounded-xl outline-none transition-all font-bold text-white text-sm ${isEditing ? 'border-netflix-red ring-2 ring-netflix-red/20' : 'border-white/5'}`}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-hover:text-netflix-red transition-colors" />
                                        <input
                                            type="email"
                                            readOnly={!isEditing}
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className={`w-full pl-12 pr-4 py-3 bg-black/40 border rounded-xl outline-none transition-all font-bold text-white text-sm ${isEditing ? 'border-netflix-red ring-2 ring-netflix-red/20' : 'border-white/5'}`}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1 sm:col-span-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Department</label>
                                    <div className="relative group">
                                        <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-hover:text-netflix-red transition-colors" />
                                        <input
                                            type="text"
                                            readOnly={!isEditing}
                                            value={department}
                                            onChange={(e) => setDepartment(e.target.value)}
                                            className={`w-full pl-12 pr-4 py-3 bg-black/40 border rounded-xl outline-none transition-all font-bold text-white text-sm ${isEditing ? 'border-netflix-red ring-2 ring-netflix-red/20' : 'border-white/5'}`}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {/* Security */}
                            <div className="bg-black/40 p-5 rounded-2xl border border-white/5">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Shield className="w-4 h-4 text-netflix-red" /> Account Security
                                </h3>
                                <div className="space-y-2">
                                    <button className="w-full flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl hover:border-netflix-red/30 transition-all group text-left">
                                        <span className="text-xs font-bold text-slate-400 group-hover:text-white">Change Password</span>
                                        <Lock className="w-4 h-4 text-slate-600" />
                                    </button>
                                    <button className="w-full flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl hover:border-netflix-red/30 transition-all group text-left">
                                        <span className="text-xs font-bold text-slate-400 group-hover:text-white">Two-Factor Auth</span>
                                        <Shield className="w-4 h-4 text-slate-600" />
                                    </button>
                                </div>
                            </div>
                            {/* Stats */}
                            <div className="bg-netflix-red/10 p-5 rounded-2xl border border-netflix-red/20">
                                <h3 className="text-[10px] font-black text-netflix-red uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Award className="w-4 h-4" /> Teaching Stats
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Classes</span>
                                        <span className="text-white font-black text-sm">2</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Students</span>
                                        <span className="text-white font-black text-sm">80</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Quizzes Created</span>
                                        <span className="text-white font-black text-sm">14</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Classes Section */}
            <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
                <h2 className="text-xl font-black text-white italic tracking-tighter uppercase mb-6 flex items-center gap-3">
                    <Users className="w-6 h-6 text-netflix-red" /> My Classes
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                    {classes.map((cls, i) => (
                        <div key={i} className="bg-black/40 p-6 rounded-2xl border border-white/5 hover:border-netflix-red/20 transition-all">
                            <h3 className="font-black text-white text-sm uppercase tracking-tight mb-3">{cls.name}</h3>
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{cls.students} Students</span>
                                <span className={`text-[10px] font-black px-3 py-1 rounded-full ${cls.avgMastery >= 65 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-netflix-red/10 text-netflix-red border border-netflix-red/20'}`}>
                                    {cls.avgMastery}% Mastery
                                </span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full ${cls.avgMastery >= 65 ? 'bg-emerald-500' : 'bg-netflix-red'}`}
                                    style={{ width: `${cls.avgMastery}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Notification Preferences */}
            <div className="bg-netflix-gray p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
                <h2 className="text-xl font-black text-white italic tracking-tighter uppercase mb-6 flex items-center gap-3">
                    <Bell className="w-6 h-6 text-netflix-red" /> Notification Preferences
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    {notifications.map((pref, idx) => (
                        <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5">
                            <div className="relative inline-flex items-center cursor-pointer mt-1">
                                <input type="checkbox" defaultChecked className="sr-only peer" id={`notif-t-${idx}`} />
                                <label htmlFor={`notif-t-${idx}`} className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-netflix-red cursor-pointer" />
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
