import { useState } from 'react';
import { User, Mail, Shield, Camera, Save, Bell, Lock, Globe } from 'lucide-react';

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState('Evans Osei');
    const [email, setEmail] = useState('evans.osei@lincolnhigh.edu');

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-primary-600 to-indigo-600"></div>
                <div className="px-8 pb-8">
                    <div className="relative flex justify-between items-end -mt-12 mb-6">
                        <div className="relative">
                            <div className="w-32 h-32 rounded-3xl bg-white p-1 shadow-xl">
                                <div className="w-full h-full rounded-2xl bg-slate-200 flex items-center justify-center text-4xl font-black text-slate-400">
                                    {name.charAt(0)}
                                </div>
                            </div>
                            <button className="absolute bottom-2 right-2 p-2 bg-primary-600 text-white rounded-xl shadow-lg hover:bg-primary-700 transition-all">
                                <Camera className="w-4 h-4" />
                            </button>
                        </div>
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="bg-white border-2 border-slate-200 hover:border-primary-500 hover:text-primary-600 px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2"
                        >
                            {isEditing ? <><Save className="w-4 h-4" /> Save Profile</> : 'Edit Profile'}
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-6">
                            <div>
                                <h1 className="text-3xl font-black text-slate-800">{name}</h1>
                                <p className="text-slate-500 font-medium tracking-wide">Senior Educator • Science Department</p>
                            </div>

                            <div className="grid gap-4">
                                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 italic text-slate-600 leading-relaxed font-medium">
                                    "Dedicated to bridging the learning gap for every student through data-driven instruction and personalized feedback."
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-primary-600 transition-colors" />
                                            <input
                                                type="text"
                                                readOnly={!isEditing}
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className={`w-full pl-12 pr-4 py-3 bg-white border-2 rounded-xl outline-none transition-all font-bold text-slate-700 ${isEditing ? 'border-primary-500 ring-4 ring-primary-50' : 'border-slate-100'}`}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                        <div className="relative group">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-primary-600 transition-colors" />
                                            <input
                                                type="email"
                                                readOnly={!isEditing}
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className={`w-full pl-12 pr-4 py-3 bg-white border-2 rounded-xl outline-none transition-all font-bold text-slate-700 ${isEditing ? 'border-primary-500 ring-4 ring-primary-50' : 'border-slate-100'}`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Shield className="w-4 h-4 text-primary-600" /> Account Security
                                </h3>
                                <div className="space-y-3">
                                    <button className="w-full flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl hover:border-primary-500 transition-all group">
                                        <span className="text-sm font-bold text-slate-600 group-hover:text-primary-700">Change Password</span>
                                        <Lock className="w-4 h-4 text-slate-300" />
                                    </button>
                                    <button className="w-full flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl hover:border-primary-500 transition-all group">
                                        <span className="text-sm font-bold text-slate-600 group-hover:text-primary-700">Two-Factor Auth</span>
                                        <Shield className="w-4 h-4 text-slate-300" />
                                    </button>
                                </div>
                            </div>

                            <div className="bg-primary-900 p-6 rounded-2xl text-white shadow-lg overflow-hidden relative">
                                <Globe className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
                                <h3 className="text-xs font-black uppercase tracking-widest mb-4 relative z-10">Language & Region</h3>
                                <select className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-sm font-bold focus:bg-white focus:text-slate-900 outline-none transition-all relative z-10">
                                    <option className="text-slate-900">English (US)</option>
                                    <option className="text-slate-900">French</option>
                                    <option className="text-slate-900">Twi</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Notification Preferences */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
                <h2 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                    <Bell className="w-6 h-6 text-primary-600" /> Notification Preferences
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                    {[
                        { title: 'New Quiz Assignments', desc: 'When a teacher assigns a new test.' },
                        { title: 'Gap Alerts', desc: 'When a critical learning gap is detected.' },
                        { title: 'Weekly Reports', desc: 'Summary of performance and progress.' },
                        { title: 'Platform Updates', desc: 'New features and improvements.' }
                    ].map((pref, idx) => (
                        <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                            <div className="relative inline-flex items-center cursor-pointer mt-1">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                            </div>
                            <div>
                                <div className="font-bold text-slate-800">{pref.title}</div>
                                <div className="text-xs text-slate-500 font-medium">{pref.desc}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
