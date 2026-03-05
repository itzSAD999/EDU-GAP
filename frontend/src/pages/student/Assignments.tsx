import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Play, AlertCircle, Calendar, Zap, CheckCircle2 } from 'lucide-react';
import { CURRENT_STUDENT_ID, getStudentAssignments } from '../../data/mockData';

export default function Assignments() {
    const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

    const assignments = getStudentAssignments(CURRENT_STUDENT_ID);

    const filteredAssignments = assignments.filter(a => {
        if (filter === 'all') return true;
        if (filter === 'completed') return a.status === 'completed';
        return a.status !== 'completed';
    });

    return (
        <div className="space-y-10 pb-12">
            {/* Header Billboard */}
            <div className="relative h-48 rounded-[2.5rem] overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/80 to-transparent z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-1000"
                    alt="Assignments Hero"
                />
                <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
                    <div className="flex justify-between items-end">
                        <div>
                            <h1 className="text-4xl font-black text-white mb-2 tracking-tighter uppercase">My Tasks</h1>
                            <p className="text-slate-400 font-medium">Manage your school assessments and identifying gaps.</p>
                        </div>
                        <div className="flex gap-2 p-1 bg-black/40 backdrop-blur-md rounded-xl border border-white/5">
                            {(['all', 'pending', 'completed'] as const).map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setFilter(f)}
                                    className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-white text-black' : 'text-slate-500 hover:text-white'}`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid gap-6">
                {filteredAssignments.map((assignment) => (
                    <div
                        key={assignment.id}
                        className={`bg-netflix-gray p-8 rounded-[2.5rem] border transition-all hover:scale-[1.01] hover:shadow-2xl hover:bg-white/5 flex flex-col md:flex-row md:items-center justify-between gap-8 ${assignment.status === 'overdue' ? 'border-netflix-red/30 bg-netflix-red/5' :
                            assignment.status === 'completed' ? 'border-emerald-500/20 bg-emerald-500/5' :
                                'border-white/5 shadow-xl'
                            }`}
                    >
                        <div className="flex items-start gap-8">
                            <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center shrink-0 shadow-lg relative group ${assignment.status === 'overdue' ? 'bg-netflix-red text-white' :
                                assignment.status === 'completed' ? 'bg-emerald-500 text-white' :
                                    'bg-white/5 text-slate-400 group-hover:text-white'
                                }`}>
                                <BookOpen className="w-10 h-10 transition-transform group-hover:scale-110" />
                                {assignment.severity === 'High' && assignment.status !== 'completed' && (
                                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-netflix-red rounded-full border-4 border-netflix-black flex items-center justify-center">
                                        <AlertCircle className="w-3 h-3 text-white" />
                                    </div>
                                )}
                            </div>

                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-3 mb-2">
                                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded bg-black/40 ${assignment.status === 'overdue' ? 'text-netflix-red' :
                                        assignment.status === 'completed' ? 'text-emerald-400' : 'text-slate-500'
                                        }`}>
                                        {assignment.subject}
                                    </span>
                                    {assignment.status === 'overdue' && (
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white bg-netflix-red px-3 py-1 rounded">
                                            OVERDUE
                                        </span>
                                    )}
                                    {assignment.status === 'completed' && (
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white bg-emerald-600 px-3 py-1 rounded">
                                            MASTERED
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2 tracking-tight group-hover:text-netflix-red transition-colors">{assignment.title}</h3>
                                <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                    <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {assignment.timeLimit}</span>
                                    <span className="flex items-center gap-2"><Zap className="w-4 h-4" /> {assignment.questions} Questions</span>
                                    <span className={`flex items-center gap-2 ${assignment.status === 'overdue' ? 'text-netflix-red' : 'text-slate-400'}`}>
                                        <Calendar className="w-4 h-4" /> Due {new Date(assignment.dueDate).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            {assignment.status === 'completed' ? (
                                <button className="netflix-button-secondary py-3 px-8 text-xs">
                                    Review Answers
                                </button>
                            ) : (
                                <Link
                                    to={`/student/quiz/${assignment.id}`}
                                    className={`netflix-button-primary group/btn py-4 px-10 text-xs ${assignment.status === 'overdue' ? 'bg-netflix-red text-white' : ''
                                        }`}
                                >
                                    <Play className="w-4 h-4 fill-current transition-transform group-hover/btn:scale-110" /> Start Quiz Space
                                </Link>
                            )}
                        </div>
                    </div>
                ))}

                {filteredAssignments.length === 0 && (
                    <div className="bg-netflix-gray p-24 rounded-[3rem] border border-dashed border-white/10 text-center shadow-inner">
                        <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl">
                            <CheckCircle2 className="w-12 h-12 text-slate-700" />
                        </div>
                        <h3 className="text-3xl font-black text-white mb-3 tracking-tighter uppercase">All Caught Up!</h3>
                        <p className="text-slate-500 font-medium text-lg">No {filter === 'all' ? '' : filter} assignments found. Great time for a self-study session?</p>
                        <Link to="/student/learn" className="inline-flex mt-10 netflix-button-secondary py-4 px-10 text-xs">Explore Learning Center</Link>
                    </div>
                )}
            </div>
        </div>
    );
}
