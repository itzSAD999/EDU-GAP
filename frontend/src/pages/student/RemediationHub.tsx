import { useNavigate } from 'react-router-dom';
import {
    ShieldAlert,
    Activity,
    Zap,
    History,
    Play,
    Target,
    Clock,
    CheckCircle2,
} from 'lucide-react';

export default function RemediationHub() {
    const navigate = useNavigate();

    const flags = [
        { id: 1, topic: 'Respiration & Carbon Cycles', subject: 'Integrated Science', source: 'Mrs. Sarah Mensah', urgency: 'URGENT', reason: 'Critical concept for terminal exam.', xp: 450 },
        { id: 2, topic: 'Modular Arithmetic', subject: 'Core Mathematics', source: 'AI System Audit', urgency: 'REQUIRED', reason: 'Recent quiz failure detected.', xp: 300 },
        { id: 3, topic: 'Literature Devices', subject: 'English Language', source: 'Mock Exam Analysis', urgency: 'SUGGESTED', reason: 'Low point density in essay section.', xp: 200 }
    ];

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-indigo-500 -translate-y-8 translate-x-8">
                    <ShieldAlert className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 text-indigo-400 mb-4">
                        <Activity className="w-6 h-6 animate-pulse" />
                        <span className="text-sm font-black uppercase tracking-[0.4em]">EDUCATOR GAP SYNC</span>
                    </div>
                    <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase mb-2">Remediation <span className="text-indigo-400">Vault</span></h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest leading-relaxed max-w-xl">
                        Address critical learning gaps identified by your teachers and AI diagnostic audits.
                    </p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto space-y-10">
                <div className="flex justify-between items-end px-4">
                    <div>
                        <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Active <span className="text-indigo-400">Gaps</span></h2>
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Sourced from MoE Directives & AI Sychronization</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-2 text-[10px] font-black cursor-pointer hover:bg-white/10 transition-all text-slate-400">
                        <History className="w-4 h-4" /> CLEARANCE HISTORY
                    </div>
                </div>

                <div className="space-y-6 px-4">
                    {flags.map((flag) => (
                        <div key={flag.id} className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 relative overflow-hidden group hover:border-indigo-500/30 hover:bg-white/5 transition-all">
                            <div className="absolute top-0 left-0 w-2 h-full bg-indigo-500 opacity-50"></div>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase ${flag.urgency === 'URGENT' ? 'bg-netflix-red/20 text-netflix-red' :
                                            flag.urgency === 'REQUIRED' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-500/20 text-slate-400'
                                            }`}>
                                            {flag.urgency}
                                        </span>
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic flex items-center gap-2">
                                            <Target className="w-3 h-3" /> {flag.subject}
                                        </span>
                                    </div>
                                    <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-2">{flag.topic}</h3>
                                    <p className="text-xs text-slate-400 font-medium italic mb-6">Flagged by: {flag.source} • <span className="text-slate-500">{flag.reason}</span></p>

                                    <div className="flex gap-10">
                                        <div>
                                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Time to Clearance</div>
                                            <div className="text-sm font-black text-white italic flex items-center gap-2 uppercase tracking-tighter"><Clock className="w-4 h-4 text-indigo-400" /> 45 MINS</div>
                                        </div>
                                        <div>
                                            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Potential Gain</div>
                                            <div className="text-sm font-black text-emerald-400 italic flex items-center gap-2 uppercase tracking-tighter"><Zap className="w-4 h-4" /> +{flag.xp} XP</div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => navigate(`/student/quiz/${flag.id}`)}
                                    className="bg-indigo-500 text-white w-full md:w-auto px-10 py-6 rounded-3xl font-black text-xs uppercase italic tracking-widest shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-4 hover:scale-105 transition-all group"
                                >
                                    REPAIR GAP <Play className="w-5 h-5 fill-current group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* clearance progress card */}
                <div className="px-4">
                    <div className="bg-black/40 p-12 rounded-[4rem] border border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 mt-12">
                        <div className="flex items-center gap-8">
                            <div className="w-20 h-20 bg-indigo-500/10 rounded-3xl flex items-center justify-center text-indigo-400 shadow-2xl">
                                <CheckCircle2 className="w-10 h-10" />
                            </div>
                            <div>
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Weekly Resolution Rate</div>
                                <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter">85% Clearance Rate</h4>
                                <p className="text-[8px] font-black text-indigo-400 uppercase tracking-widest mt-1 italic">You are clearing gaps faster than the regional average.</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-6xl font-black text-white italic tracking-tighter">12</div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">GAPS RESOLVED THIS MONTH</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
