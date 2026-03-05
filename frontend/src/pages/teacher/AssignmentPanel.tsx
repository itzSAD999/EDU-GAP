import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Users,
    User,
    Calendar,
    Clock,
    CheckCircle2,
    ChevronLeft,
    Send,
    AlertCircle,
    Hash
} from 'lucide-react';
import { CLASSES, getClassStudents, CURRENT_TEACHER_ID, getTeacherClasses } from '../../data/mockData';

type TargetMode = 'class' | 'individual';

export default function AssignmentPanel() {
    const { id: quizId } = useParams();
    const navigate = useNavigate();

    const teacherClasses = getTeacherClasses(CURRENT_TEACHER_ID);
    const [selectedClass, setSelectedClass] = useState(teacherClasses[0]?.id ?? CLASSES[0].id);
    const [targetMode, setTargetMode] = useState<TargetMode>('class');
    const [selectedStudents, setSelectedStudents] = useState<number[]>([]);
    const [deadline, setDeadline] = useState('');
    const [attemptLimit, setAttemptLimit] = useState(1);
    const [submitted, setSubmitted] = useState(false);

    const classStudents = getClassStudents(selectedClass);
    const activeClass = teacherClasses.find(c => c.id === selectedClass) ?? teacherClasses[0];

    const toggleStudent = (id: number) => {
        setSelectedStudents(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    const handleAssign = () => {
        setSubmitted(true);
        setTimeout(() => navigate(-1), 2000);
    };

    const recipientCount = targetMode === 'class'
        ? classStudents.length
        : selectedStudents.length;

    if (submitted) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center space-y-6 animate-in fade-in duration-500">
                    <div className="w-24 h-24 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                    </div>
                    <h2 className="text-3xl font-black text-white tracking-tighter">Quiz Assigned!</h2>
                    <p className="text-slate-400 font-medium">
                        Sent to <span className="text-white font-black">{recipientCount} student{recipientCount !== 1 ? 's' : ''}</span>
                        {deadline && ` · Due ${new Date(deadline).toLocaleDateString()}`}
                    </p>
                    <p className="text-slate-600 text-sm font-medium">Returning to dashboard…</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            {/* Header */}
            <div>
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-6 text-xs font-black uppercase tracking-widest"
                >
                    <ChevronLeft className="w-4 h-4" /> Back
                </button>
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-xs font-black text-[#e50914] uppercase tracking-[0.3em] mb-2">
                            Assignment Panel
                        </p>
                        <h1 className="text-4xl font-black text-white tracking-tighter">
                            Assign Quiz #{quizId}
                        </h1>
                        <p className="text-slate-500 font-medium mt-2">
                            Configure target audience, deadline & attempt rules.
                        </p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-xs font-black text-slate-400 uppercase tracking-widest">
                        <Hash className="w-4 h-4" /> Quiz {quizId}
                    </div>
                </div>
            </div>

            {/* Step 1 — Select Class */}
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 space-y-6">
                <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#e50914] text-white text-[10px] flex items-center justify-center font-black">1</span>
                    Select Class
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    {teacherClasses.map(cls => (
                        <button
                            key={cls.id}
                            onClick={() => { setSelectedClass(cls.id); setSelectedStudents([]); }}
                            className={`p-6 rounded-2xl text-left border transition-all ${selectedClass === cls.id
                                    ? 'border-[#e50914] bg-[#e50914]/10'
                                    : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                                    <Users className="w-5 h-5 text-indigo-400" />
                                </div>
                                {selectedClass === cls.id && (
                                    <CheckCircle2 className="w-5 h-5 text-[#e50914]" />
                                )}
                            </div>
                            <h3 className="font-black text-white">{cls.name}</h3>
                            <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-widest">{cls.subject}</p>
                            <p className="text-xs text-slate-600 font-bold mt-2">{cls.studentIds.length} students · Code: {cls.code}</p>
                        </button>
                    ))}
                </div>
            </div>

            {/* Step 2 — Target */}
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 space-y-6">
                <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#e50914] text-white text-[10px] flex items-center justify-center font-black">2</span>
                    Target
                </h2>
                <div className="flex gap-4">
                    {[
                        { mode: 'class' as TargetMode, icon: Users, label: 'Entire Class', sub: `All ${classStudents.length} students` },
                        { mode: 'individual' as TargetMode, icon: User, label: 'Specific Students', sub: 'Select from roster' },
                    ].map(opt => (
                        <button
                            key={opt.mode}
                            onClick={() => setTargetMode(opt.mode)}
                            className={`flex-1 p-6 rounded-2xl text-left border transition-all ${targetMode === opt.mode
                                    ? 'border-[#e50914] bg-[#e50914]/10'
                                    : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                                }`}
                        >
                            <opt.icon className={`w-6 h-6 mb-4 ${targetMode === opt.mode ? 'text-[#e50914]' : 'text-slate-500'}`} />
                            <p className="font-black text-white text-sm">{opt.label}</p>
                            <p className="text-[11px] text-slate-500 font-medium mt-1">{opt.sub}</p>
                        </button>
                    ))}
                </div>

                {/* Individual student selector */}
                {targetMode === 'individual' && (
                    <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                            Select students ({selectedStudents.length} of {classStudents.length} selected)
                        </p>
                        <div className="grid gap-3">
                            {classStudents.map(s => (
                                <button
                                    key={s.id}
                                    onClick={() => toggleStudent(s.id)}
                                    className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${selectedStudents.includes(s.id)
                                            ? 'border-indigo-500/40 bg-indigo-500/10'
                                            : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm ${selectedStudents.includes(s.id) ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400'
                                            }`}>
                                            {s.name.charAt(0)}
                                        </div>
                                        <div className="text-left">
                                            <p className="font-black text-white text-sm">{s.name}</p>
                                            <p className="text-[11px] text-slate-500">{s.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${s.riskLevel === 'High' ? 'bg-red-500/10 text-red-400' :
                                                s.riskLevel === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                                                    'bg-emerald-500/10 text-emerald-400'
                                            }`}>{s.riskLevel} Risk</span>
                                        {selectedStudents.includes(s.id)
                                            ? <CheckCircle2 className="w-5 h-5 text-indigo-400" />
                                            : <div className="w-5 h-5 rounded-full border border-white/20" />
                                        }
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Step 3 — Rules */}
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 space-y-6">
                <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#e50914] text-white text-[10px] flex items-center justify-center font-black">3</span>
                    Deadline & Rules
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Calendar className="w-4 h-4" /> Deadline
                            <span className="text-slate-700">(optional)</span>
                        </label>
                        <input
                            type="datetime-local"
                            value={deadline}
                            onChange={e => setDeadline(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-medium focus:outline-none focus:border-[#e50914]/50 focus:bg-[#e50914]/5 transition-all"
                        />
                        {deadline && (
                            <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />
                                Students receive a push reminder 24h before this deadline.
                            </p>
                        )}
                    </div>
                    <div className="space-y-3">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Clock className="w-4 h-4" /> Attempt Limit
                        </label>
                        <div className="flex gap-3">
                            {[1, 2, 3].map(n => (
                                <button
                                    key={n}
                                    onClick={() => setAttemptLimit(n)}
                                    className={`flex-1 py-3 rounded-xl font-black text-sm border transition-all ${attemptLimit === n
                                            ? 'bg-[#e50914] text-white border-[#e50914]'
                                            : 'bg-white/5 text-slate-400 border-white/10 hover:border-white/20'
                                        }`}
                                >
                                    {n}×
                                </button>
                            ))}
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium">Default: 1. Max: 3 per student.</p>
                    </div>
                </div>
            </div>

            {/* Summary & Confirm */}
            <div className="bg-gradient-to-br from-[#e50914]/10 to-transparent border border-[#e50914]/20 rounded-[2rem] p-8">
                <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Assignment Summary</h2>
                <div className="grid sm:grid-cols-3 gap-6 mb-8">
                    {[
                        { label: 'Quiz', val: `#${quizId}` },
                        { label: 'Class', val: activeClass?.name ?? '—' },
                        { label: 'Recipients', val: `${recipientCount} student${recipientCount !== 1 ? 's' : ''}` },
                        { label: 'Deadline', val: deadline ? new Date(deadline).toLocaleString() : 'None set' },
                        { label: 'Attempt Limit', val: `${attemptLimit}×` },
                        { label: 'Visible Immediately', val: 'Yes' },
                    ].map(item => (
                        <div key={item.label}>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                            <p className="font-black text-white">{item.val}</p>
                        </div>
                    ))}
                </div>

                {targetMode === 'individual' && selectedStudents.length === 0 ? (
                    <div className="flex items-center gap-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl mb-6">
                        <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
                        <p className="text-sm text-amber-400 font-medium">Select at least one student to continue.</p>
                    </div>
                ) : null}

                <button
                    onClick={handleAssign}
                    disabled={targetMode === 'individual' && selectedStudents.length === 0}
                    className="w-full flex items-center justify-center gap-3 bg-[#e50914] hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-black uppercase tracking-widest py-5 rounded-2xl text-sm transition-all hover:scale-[1.01] shadow-2xl shadow-red-500/20"
                >
                    <Send className="w-5 h-5" />
                    Assign to {recipientCount} Student{recipientCount !== 1 ? 's' : ''}
                </button>
            </div>
        </div>
    );
}
