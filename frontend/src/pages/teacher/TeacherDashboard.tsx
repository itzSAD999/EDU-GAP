import { Link } from 'react-router-dom';
import {
    Users,
    PlusCircle,
    ArrowRight,
    Activity,
    TrendingUp,
    AlertTriangle,
    Brain,
    ShieldCheck,
    ChevronRight,
    BookOpen
} from 'lucide-react';
import { CURRENT_TEACHER_ID, getTeacherClasses, STUDENTS } from '../../data/mockData';

const teacherClasses = getTeacherClasses(CURRENT_TEACHER_ID);
const highRisk = STUDENTS.filter(s => teacherClasses.some(c => c.studentIds.includes(s.id)) && s.riskLevel === 'High').length;
const avgMastery = Math.round(teacherClasses.reduce((sum, c) => sum + c.avgMastery, 0) / (teacherClasses.length || 1));

export default function TeacherDashboard() {
    return (
        <div className="space-y-12 pb-20">
            {/* Cinematic Billboard */}
            <div className="relative h-[350px] rounded-[3.5rem] overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/40 to-transparent z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[3000ms]"
                    alt="Teacher Dashboard"
                />
                <div className="absolute inset-0 z-20 p-12 flex flex-col justify-end">
                    <div className="flex items-center gap-3 text-netflix-red mb-4">
                        <Activity className="w-5 h-5" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Educator Insight Engine</span>
                    </div>
                    <h1 className="text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-none italic">
                        Classroom <br /> <span className="text-netflix-red">Mastery</span>
                    </h1>
                    <div className="flex gap-6 mt-6">
                        <Link to="/teacher/quiz/create" className="netflix-button-primary py-4 px-10 text-xs">
                            <PlusCircle className="w-4 h-4" /> Build New Quiz
                        </Link>
                        <Link to="/teacher/curriculum" className="netflix-button-secondary py-4 px-10 text-xs border-none bg-white/10 backdrop-blur-md">
                            <BookOpen className="w-4 h-4" /> Curriculum Manager
                        </Link>
                    </div>
                </div>
            </div>

            {/* Core Stats Overlays */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 px-4">
                {[
                    { label: 'Active Classes', val: String(teacherClasses.length), icon: <Users />, color: 'text-indigo-400' },
                    { label: 'Avg Mastery', val: `${avgMastery}%`, icon: <TrendingUp />, color: 'text-emerald-400' },
                    { label: 'High Risk Students', val: String(highRisk), icon: <AlertTriangle />, color: 'text-netflix-red' },
                    { label: 'Pending Remediation', val: '12', icon: <Activity />, color: 'text-amber-400' }
                ].map((stat, i) => (
                    <div key={i} className="netflix-card p-8 border-white/5 flex flex-col justify-between hover:scale-105 transition-all">
                        <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${stat.color}`}>
                            {stat.icon}
                        </div>
                        <div>
                            <div className="text-4xl font-black text-white tracking-tighter">{stat.val}</div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">{stat.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-12 px-4">
                {/* Active Classes Carousel Grid */}
                <div className="lg:col-span-2 space-y-10">
                    <div className="flex justify-between items-center">
                        <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Subject Classrooms</h2>
                        <button className="text-[10px] font-black text-slate-500 hover:text-white transition-colors tracking-widest uppercase">View All Schedules</button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {teacherClasses.map((cls) => (
                            <Link key={cls.id} to={`/teacher/class/${cls.id}`} className="netflix-card p-10 border-white/5 group relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-netflix-red/5 rounded-bl-[100px] -translate-y-8 translate-x-8 group-hover:scale-110 transition-transform"></div>
                                <div className="flex justify-between items-start mb-10 relative z-10">
                                    <div className="p-4 bg-white/5 rounded-2xl text-netflix-red group-hover:bg-netflix-red group-hover:text-white transition-all shadow-xl">
                                        <Users className="w-8 h-8" />
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-black text-white">{cls.avgMastery}%</div>
                                        <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Aggregate Mastery</div>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2 tracking-tighter uppercase">{cls.name}</h3>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-8">{cls.subject}</p>

                                <div className="flex items-center justify-between pt-8 border-t border-white/5">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-netflix-black flex items-center justify-center text-[8px] font-black">
                                                {String.fromCharCode(64 + i)}
                                            </div>
                                        ))}
                                        <div className="w-8 h-8 rounded-full bg-netflix-red border-2 border-netflix-black flex items-center justify-center text-[8px] font-black">
                                            +{Math.max(0, cls.studentIds.length - 4)}
                                        </div>
                                    </div>
                                    <ArrowRight className="w-6 h-6 text-slate-700 group-hover:text-white group-hover:translate-x-2 transition-all" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Strategic Gap Alerts */}
                <div className="space-y-10">
                    <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Risk Intelligence</h2>
                    <div className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 text-netflix-red group-hover:scale-110 transition-transform">
                            <Brain className="w-32 h-32" />
                        </div>
                        <div className="relative z-10 space-y-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-netflix-red/10 rounded-2xl flex items-center justify-center text-netflix-red">
                                    <AlertTriangle className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-black text-white uppercase tracking-tight">Priority Interventions</h4>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">3 Students need immediate focus</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { name: 'Kwabena A.', gap: 'Numbers', risk: 'HIGH' },
                                    { name: 'Ama O.', gap: 'Matter Cycles', risk: 'MED' },
                                    { name: 'Samuel B.', gap: 'Algebra', risk: 'HIGH' }
                                ].map((alert, i) => (
                                    <div key={i} className="bg-black/40 p-5 rounded-2xl border border-white/5 flex justify-between items-center group/item hover:bg-netflix-red/10 transition-all">
                                        <div>
                                            <div className="text-sm font-black text-white">{alert.name}</div>
                                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mt-1">Gap: {alert.gap}</div>
                                        </div>
                                        <div className={`text - [8px] font - black px - 3 py - 1 rounded - full border ${alert.risk === 'HIGH' ? 'border-netflix-red text-netflix-red' : 'border-amber-400 text-amber-400'
                                            } `}>
                                            {alert.risk}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Link to="/teacher/analytics" className="netflix-button-primary w-full py-5 text-[10px] tracking-widest">
                                GENERATE REMEDIATION DECK
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Unified Curriculum Feed */}
            <div className="px-4 mt-20">
                <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5">
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase px-2">Curriculum Stream</h2>
                            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-2 px-2">Recent syllabus deployments & updates</p>
                        </div>
                        <Link to="/teacher/curriculum" className="p-4 bg-white/5 rounded-full text-slate-500 hover:text-white transition-all">
                            <PlusCircle className="w-8 h-8" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Integrated Science 2026', type: 'SYLLABUS', status: 'In Sync' },
                            { title: 'WASSCE Prep Deck', type: 'PRACTICE', status: 'Deployed' },
                            { title: 'Modular Math Quiz V3', type: 'QUIZ', status: 'Draft' }
                        ].map((item, i) => (
                            <div key={i} className="bg-black/40 p-8 rounded-[2.5rem] border border-white/5 hover:border-netflix-red/30 transition-all group">
                                <div className="flex justify-between items-center mb-8">
                                    <span className="text-[8px] font-black px-3 py-1.5 bg-netflix-red/10 text-netflix-red rounded-lg tracking-widest">{item.type}</span>
                                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                </div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-8 group-hover:text-netflix-red transition-colors">{item.title}</h3>
                                <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                    <span>{item.status}</span>
                                    <ChevronRight className="w-4 h-4" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
