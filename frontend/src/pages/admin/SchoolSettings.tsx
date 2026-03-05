import { useState } from 'react';
import { School, Settings, Calendar, Palette, Bell, ShieldCheck, Globe, Save, Check, AlertCircle } from 'lucide-react';

type Tab = 'institution' | 'academic' | 'branding' | 'notifications' | 'access';

export default function SchoolSettings() {
    const [activeTab, setActiveTab] = useState<Tab>('institution');
    const [saved, setSaved] = useState(false);
    const [form, setForm] = useState({
        schoolName: 'Lincoln High School',
        domain: 'lincoln.edugap.gh',
        region: 'Volta Region',
        gapThreshold: 60,
        term: '2026 Michaelmas Term',
        grading: 'WAEC / BECE Standard',
        notifyQuiz: true,
        notifyGap: true,
        notifyReport: false,
        notifyPlatform: true,
        twoFactor: false,
        sessionTimeout: '30',
    });

    const update = (k: string, v: string | number | boolean) => setForm(prev => ({ ...prev, [k]: v }));

    const save = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const tabs: { id: Tab; icon: React.ReactNode; label: string }[] = [
        { id: 'institution', icon: <School className="w-4 h-4" />, label: 'Institution Profile' },
        { id: 'academic', icon: <Calendar className="w-4 h-4" />, label: 'Academic Year' },
        { id: 'branding', icon: <Palette className="w-4 h-4" />, label: 'Branding & UI' },
        { id: 'notifications', icon: <Bell className="w-4 h-4" />, label: 'Notifications' },
        { id: 'access', icon: <ShieldCheck className="w-4 h-4" />, label: 'Access Control' },
    ];

    const field = (label: string, key: string, type: 'text' | 'number' = 'text') => (
        <div>
            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 px-2">{label}</label>
            <input
                type={type}
                value={form[key as keyof typeof form] as string | number}
                onChange={e => update(key, type === 'number' ? Number(e.target.value) : e.target.value)}
                className="w-full bg-black/40 border border-white/5 rounded-2xl p-5 text-white font-black text-xs uppercase tracking-widest outline-none focus:border-indigo-500 transition-all"
            />
        </div>
    );

    const toggle = (label: string, key: string, desc?: string) => (
        <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
            <div>
                <p className="text-sm font-black text-white">{label}</p>
                {desc && <p className="text-[10px] text-slate-500 font-medium mt-0.5">{desc}</p>}
            </div>
            <button
                onClick={() => update(key, !form[key as keyof typeof form])}
                className={`w-12 h-6 rounded-full transition-all relative ${form[key as keyof typeof form] ? 'bg-indigo-600' : 'bg-white/10'}`}
            >
                <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-all ${form[key as keyof typeof form] ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
        </div>
    );

    return (
        <div className="space-y-12 pb-20">
            {/* Save Toast */}
            {saved && (
                <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-emerald-900/90 border border-emerald-500/30 text-emerald-300 text-sm font-black px-6 py-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300">
                    <Check className="w-4 h-4" /> Configuration saved successfully
                </div>
            )}

            {/* Header */}
            <div className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-indigo-500 -translate-y-8 translate-x-8">
                    <Settings className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 text-indigo-400 mb-4">
                        <Palette className="w-5 h-5" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Infrastructure Control</span>
                    </div>
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">School <span className="text-indigo-400">Settings</span></h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Configure identity, academic structures, and system presets.</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12 px-4">
                {/* Sidebar tabs */}
                <div className="space-y-4">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-4 p-5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-white text-black translate-x-3 shadow-2xl' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content panel */}
                <div className="lg:col-span-2 space-y-10">
                    {/* Institution Profile */}
                    {activeTab === 'institution' && (
                        <section className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 space-y-8">
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">Identity & Info</h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                {field('School Name', 'schoolName')}
                                {field('Region', 'region')}
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 px-2">Domain Identifier</label>
                                <div className="flex items-center bg-black/40 border border-white/5 rounded-2xl p-5 focus-within:border-indigo-500 transition-all">
                                    <Globe className="w-4 h-4 text-slate-600 mr-4" />
                                    <input
                                        type="text"
                                        value={form.domain}
                                        onChange={e => update('domain', e.target.value)}
                                        className="bg-transparent border-none p-0 text-white font-black text-xs uppercase tracking-widest outline-none flex-1"
                                    />
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Academic Year */}
                    {activeTab === 'academic' && (
                        <section className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 space-y-8">
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">Academic Parameters</h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 px-2">Current Term</label>
                                    <select
                                        value={form.term}
                                        onChange={e => update('term', e.target.value)}
                                        className="w-full bg-black/40 border border-white/5 rounded-2xl p-5 text-white font-black text-xs uppercase tracking-widest outline-none focus:border-indigo-500 appearance-none transition-all"
                                    >
                                        <option>2026 Michaelmas Term</option>
                                        <option>2026 Hillary Term</option>
                                        <option>2026 Trinity Term</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 px-2">Grading System</label>
                                    <select
                                        value={form.grading}
                                        onChange={e => update('grading', e.target.value)}
                                        className="w-full bg-black/40 border border-white/5 rounded-2xl p-5 text-white font-black text-xs uppercase tracking-widest outline-none focus:border-indigo-500 appearance-none transition-all"
                                    >
                                        <option>WAEC / BECE Standard</option>
                                        <option>IGCSE Scale</option>
                                        <option>National GPA</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 px-2">
                                    Gap Detection Threshold — {form.gapThreshold}%
                                </label>
                                <input
                                    type="range" min={40} max={80} value={form.gapThreshold}
                                    onChange={e => update('gapThreshold', Number(e.target.value))}
                                    className="w-full accent-indigo-500"
                                />
                                <div className="flex justify-between text-[10px] font-black text-slate-600 uppercase tracking-widest mt-2">
                                    <span>40% (Lenient)</span><span>PRD Default: 60%</span><span>80% (Strict)</span>
                                </div>
                                <p className="text-[10px] text-slate-600 font-medium mt-2 flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> Subtopics below this accuracy are flagged as WEAK.
                                </p>
                            </div>
                        </section>
                    )}

                    {/* Branding */}
                    {activeTab === 'branding' && (
                        <section className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 space-y-8">
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">Branding & UI</h3>
                            <div className="p-10 border-2 border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 group hover:border-indigo-500/30 transition-all cursor-pointer">
                                <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:text-indigo-400 group-hover:scale-110 transition-all">
                                    <School className="w-10 h-10" />
                                </div>
                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest group-hover:text-white">Upload School Logo</span>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 px-2">Platform Accent Colour</label>
                                <div className="flex gap-4">
                                    {['#e50914', '#6366f1', '#10b981', '#f59e0b', '#3b82f6'].map(c => (
                                        <button key={c} className="w-10 h-10 rounded-full border-2 border-white/10 hover:scale-110 transition-all hover:border-white/40" style={{ background: c }} />
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Notifications */}
                    {activeTab === 'notifications' && (
                        <section className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 space-y-6">
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">System Notifications</h3>
                            {toggle('New Student Submissions', 'notifyQuiz', 'Alert when students submit quizzes')}
                            {toggle('Student Gap Alerts', 'notifyGap', 'Alert when a student gap is detected')}
                            {toggle('Class Reports Ready', 'notifyReport', 'Alert when class reports are generated')}
                            {toggle('Platform Updates', 'notifyPlatform', 'EduGap AI feature and security updates')}
                        </section>
                    )}

                    {/* Access Control */}
                    {activeTab === 'access' && (
                        <section className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 space-y-6">
                            <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">Access Control</h3>
                            {toggle('Two-Factor Authentication', 'twoFactor', 'Require 2FA for all admin logins')}
                            <div>
                                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 px-2">Session Timeout (minutes)</label>
                                <select
                                    value={form.sessionTimeout}
                                    onChange={e => update('sessionTimeout', e.target.value)}
                                    className="w-full bg-black/40 border border-white/5 rounded-2xl p-5 text-white font-black text-xs uppercase tracking-widest outline-none focus:border-indigo-500 appearance-none transition-all"
                                >
                                    <option value="15">15 minutes</option>
                                    <option value="30">30 minutes</option>
                                    <option value="60">60 minutes</option>
                                    <option value="120">2 hours</option>
                                </select>
                            </div>
                            <div className="p-6 bg-red-500/5 border border-red-500/10 rounded-2xl">
                                <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-2">Danger Zone</p>
                                <p className="text-xs text-slate-500 font-medium mb-4">Deactivate all teacher sessions immediately. This cannot be undone.</p>
                                <button className="px-6 py-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all">
                                    Terminate All Sessions
                                </button>
                            </div>
                        </section>
                    )}

                    {/* Save Bar */}
                    <div className="flex justify-end gap-6 pt-4">
                        <button onClick={() => setForm(f => ({ ...f }))} className="netflix-button-secondary py-5 px-12 text-[10px]">REVERT</button>
                        <button onClick={save} className="netflix-button-primary py-5 px-12 text-[10px] bg-indigo-600 shadow-indigo-600/20 flex items-center gap-2">
                            {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                            {saved ? 'SAVED!' : 'SAVE CHANGES'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
