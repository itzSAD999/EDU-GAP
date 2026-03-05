import { Link } from 'react-router-dom';
import {
    Brain,
    Target,
    TrendingUp,
    Users,
    Zap,
    BookOpen,
    ArrowRight,
    CheckCircle2,
    Globe,
    Award
} from 'lucide-react';

const problems = [
    {
        num: '01',
        title: 'Hidden Curriculum Gaps',
        desc: 'Students progress without mastering foundational subtopics.',
        solution: 'Subtopic-level diagnostic assessments after every quiz.',
        color: 'from-red-500 to-rose-600',
    },
    {
        num: '02',
        title: 'No Granular Teacher Analytics',
        desc: 'Teachers cannot see individual student weaknesses by subtopic.',
        solution: 'Real-time heatmaps and at-risk alerts per student.',
        color: 'from-amber-500 to-orange-600',
    },
    {
        num: '03',
        title: 'Gaps Left Unaddressed',
        desc: 'After tests fail, there is no structured remediation plan.',
        solution: 'Auto-generated AI Practice Kits per student per subtopic.',
        color: 'from-indigo-500 to-violet-600',
    },
    {
        num: '04',
        title: 'Study Skills Not Taught',
        desc: 'Students lack metacognitive strategies to learn how to learn.',
        solution: 'Learning Mode with embedded study coaching and AI study plans.',
        color: 'from-emerald-500 to-teal-600',
    },
    {
        num: '05',
        title: 'Poor Mastery Tracking',
        desc: 'No cross-grade profile of a student\'s learning history.',
        solution: 'Persistent learner profiles with longitudinal mastery scores.',
        color: 'from-sky-500 to-blue-600',
    },
];

const features = [
    { icon: Target, label: 'Gap Detection Engine', desc: 'Subtopic-level accuracy computed after every quiz submission.' },
    { icon: Brain, label: 'AI Quiz Generator', desc: 'GPT-4 Turbo generates MCQs mapped to Ghana curriculum subtopics.' },
    { icon: Zap, label: 'Adaptive Practice Kits', desc: 'Personalised flashcards and mini quizzes per weak subtopic.' },
    { icon: BookOpen, label: 'Learning Mode', desc: 'Structured study skill lessons and AI-generated daily study plans.' },
    { icon: TrendingUp, label: 'Risk Prediction', desc: 'Nightly at-risk scoring (0–100) with teacher alert triggers.' },
    { icon: Award, label: 'Gamification', desc: 'XP, streaks, badges, and class leaderboards for motivation.' },
];

export default function About() {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
            {/* Nav */}
            <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-black/60 backdrop-blur-xl border-b border-white/5">
                <Link to="/" className="text-2xl font-black tracking-tighter text-[#e50914]">EDUGAP AI</Link>
                <div className="flex items-center gap-6">
                    <Link to="/login" className="text-sm font-black text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Sign In</Link>
                    <Link to="/register" className="bg-[#e50914] text-white text-sm font-black uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-red-700 transition-all">Get Started</Link>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative pt-40 pb-32 px-8 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#e50914]/5 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#e50914]/5 rounded-full blur-3xl pointer-events-none" />

                <div className="relative max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 text-[11px] font-black uppercase tracking-[0.3em] text-[#e50914] mb-8">
                        <Globe className="w-3 h-3" /> Ghana · JHS · SHS · TVET
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8">
                        Every Gap.<br />
                        <span className="text-[#e50914]">Made Visible.</span>
                    </h1>
                    <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed mb-12">
                        EduGap AI detects curriculum learning gaps at the subtopic level and automatically
                        prescribes AI-powered personalised remediation — making every student's learning
                        deficiency visible and actionable.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link to="/register" className="flex items-center gap-3 bg-[#e50914] text-white font-black uppercase tracking-widest px-10 py-5 rounded-2xl text-sm hover:bg-red-700 hover:scale-105 transition-all shadow-2xl shadow-red-500/20">
                            Start Free <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link to="/login" className="flex items-center gap-3 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest px-10 py-5 rounded-2xl text-sm hover:bg-white/10 transition-all backdrop-blur-sm">
                            Sign In
                        </Link>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="py-24 px-8 bg-white/[0.02] border-y border-white/5">
                <div className="max-w-5xl mx-auto text-center">
                    <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[#e50914] mb-6">Our Mission</p>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight text-white">
                        Detect curriculum gaps at the subtopic level.<br />
                        <span className="text-slate-500">Remediate them automatically with AI.</span>
                    </h2>
                </div>
            </section>

            {/* 5 Problems */}
            <section className="py-32 px-8">
                <div className="max-w-6xl mx-auto">
                    <p className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 mb-4">The Problem</p>
                    <h2 className="text-4xl font-black tracking-tighter mb-16">5 challenges we solve</h2>
                    <div className="grid gap-6">
                        {problems.map((p) => (
                            <div key={p.num} className="group grid md:grid-cols-[80px_1fr_1fr] gap-8 items-start p-8 rounded-[2rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all">
                                <div className={`text-5xl font-black italic bg-gradient-to-br ${p.color} bg-clip-text text-transparent leading-none`}>
                                    {p.num}
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-white mb-2">{p.title}</h3>
                                    <p className="text-slate-500 font-medium leading-relaxed">{p.desc}</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-[#e50914] shrink-0 mt-0.5" />
                                    <p className="text-slate-300 font-medium leading-relaxed">{p.solution}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-32 px-8 bg-white/[0.02] border-y border-white/5">
                <div className="max-w-6xl mx-auto">
                    <p className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 mb-4">Core Engines</p>
                    <h2 className="text-4xl font-black tracking-tighter mb-16">Built for Ghana's classrooms</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f) => {
                            const Icon = f.icon;
                            return (
                                <div key={f.label} className="p-8 rounded-[2rem] border border-white/5 bg-white/[0.02] hover:border-[#e50914]/20 hover:bg-[#e50914]/5 transition-all group">
                                    <div className="w-14 h-14 rounded-2xl bg-[#e50914]/10 flex items-center justify-center mb-6 group-hover:bg-[#e50914]/20 transition-colors">
                                        <Icon className="w-7 h-7 text-[#e50914]" />
                                    </div>
                                    <h3 className="text-lg font-black text-white mb-3">{f.label}</h3>
                                    <p className="text-slate-500 font-medium leading-relaxed text-sm">{f.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Who it's for */}
            <section className="py-32 px-8">
                <div className="max-w-6xl mx-auto">
                    <p className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 mb-4">Users</p>
                    <h2 className="text-4xl font-black tracking-tighter mb-16">Three roles, one platform</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { role: 'School Admin', icon: Users, color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20', perks: ['Register school', 'Invite & approve teachers', 'School-wide analytics', 'Export reports'] },
                            { role: 'Teacher', icon: TrendingUp, color: 'bg-amber-500/10 text-amber-400 border-amber-500/20', perks: ['Create classes & quizzes', 'AI quiz generation', 'Student gap heatmaps', 'Prescribe practice kits'] },
                            { role: 'Student', icon: Zap, color: 'bg-[#e50914]/10 text-[#e50914] border-[#e50914]/20', perks: ['Join class by code', 'Take quizzes with feedback', 'Personalised practice kits', 'XP, streaks & badges'] },
                        ].map((u) => {
                            const Icon = u.icon;
                            return (
                                <div key={u.role} className={`p-8 rounded-[2rem] border ${u.color} bg-white/[0.02]`}>
                                    <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-6 ${u.color}`}>
                                        <Icon className="w-7 h-7" />
                                    </div>
                                    <h3 className="text-2xl font-black text-white mb-6">{u.role}</h3>
                                    <ul className="space-y-3">
                                        {u.perks.map(p => (
                                            <li key={p} className="flex items-center gap-3 text-sm text-slate-400 font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                                                {p}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 px-8 text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">
                        Ready to close <span className="text-[#e50914]">every gap?</span>
                    </h2>
                    <p className="text-slate-400 font-medium text-lg mb-12 leading-relaxed">
                        Join schools across Ghana using EduGap AI to make student learning deficiencies visible and actionable.
                    </p>
                    <Link to="/register" className="inline-flex items-center gap-3 bg-[#e50914] text-white font-black uppercase tracking-widest px-12 py-6 rounded-2xl text-sm hover:bg-red-700 hover:scale-105 transition-all shadow-2xl shadow-red-500/30">
                        Get Started Free <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                <span className="text-2xl font-black tracking-tighter text-[#e50914]">EDUGAP AI</span>
                <p className="text-slate-600 text-sm font-medium">v1.0 · Ghana JHS, SHS & TVET · Web PWA</p>
                <div className="flex gap-6">
                    <Link to="/login" className="text-slate-600 hover:text-white text-sm font-black uppercase tracking-widest transition-colors">Sign In</Link>
                    <Link to="/register" className="text-slate-600 hover:text-white text-sm font-black uppercase tracking-widest transition-colors">Register</Link>
                </div>
            </footer>
        </div>
    );
}
