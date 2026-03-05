import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getClassStudents, getClassById, getClassGaps, CURRENT_TEACHER_ID, getTeacherClasses } from '../../data/mockData';
import {
    Users,
    FileText,
    BarChart3,
    Settings,
    Play,
    BookOpen,
    Plus,
    Trash2,
    Upload,
    FileCheck,
    TrendingUp,
    AlertTriangle,
    ArrowLeft,
    Mail,
    Phone,
    Award,
    Activity,
    ChevronRight,
    Search,
    Download
} from 'lucide-react';


export default function TeacherClassSpace() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('students');
    const [searchTerm, setSearchTerm] = useState('');

    // Pull real class data from the central store
    const teacherClasses = getTeacherClasses(CURRENT_TEACHER_ID);
    const primaryClass = teacherClasses[0] ?? getClassById(1)!;
    const classGaps = getClassGaps(primaryClass.id);

    const students = getClassStudents(primaryClass.id).map(s => ({
        id: s.id,
        name: s.name,
        avgScore: s.avgScore,
        attendance: s.attendance,
        riskLevel: s.riskLevel,
        riskScore: s.riskScore,
        gaps: s.gaps,
        recentScores: s.recentScores,
        contact: { email: s.email, phone: s.phone },
    }));

    const [selectedStudent, setSelectedStudent] = useState<typeof students[0] | null>(null);

    const [topics, setTopics] = useState([
        {
            id: 1,
            name: 'Cell Biology',
            subtopics: [
                { id: 101, name: 'Cell Structures', material: 'Notes_V1.pdf' },
                { id: 102, name: 'Organelles', material: null }
            ]
        },
        {
            id: 2,
            name: 'Human Anatomy',
            subtopics: [
                { id: 201, name: 'Circulatory System', material: 'Diagrams.pptx' }
            ]
        }
    ]);

    const filteredStudents = students.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const addTopic = () => {
        const name = prompt("Enter Topic Name:");
        if (name) {
            setTopics([...topics, { id: Date.now(), name, subtopics: [] }]);
        }
    };

    const addSubtopic = (topicId: number) => {
        const name = prompt("Enter Subtopic Name:");
        if (name) {
            setTopics(topics.map(t => t.id === topicId
                ? { ...t, subtopics: [...t.subtopics, { id: Date.now(), name, material: null }] }
                : t
            ));
        }
    };

    const uploadMaterial = (topicId: number, subtopicId: number) => {
        setTopics(prevTopics => prevTopics.map(t => t.id === topicId
            ? {
                ...t,
                subtopics: t.subtopics.map(s => s.id === subtopicId
                    ? { ...s, material: "Lecture_Ref_" + Math.floor(Math.random() * 100) + ".pdf" }
                    : s)
            }
            : t
        ));
    };

    return (
        <div className="space-y-6 pb-20">
            {/* Class Header */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Form 2A</h1>
                            <span className="bg-primary-100 text-primary-700 text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">Science</span>
                        </div>
                        <p className="text-slate-500 font-medium">
                            Class Code: <span className="font-mono font-bold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg ml-2">XJ92K8</span>
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button className="p-3 border border-slate-200 rounded-2xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all">
                            <Download className="w-5 h-5" />
                        </button>
                        <button className="p-3 border border-slate-200 rounded-2xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all">
                            <Settings className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="flex border-b border-slate-100 mt-10 -mx-8 px-8 overflow-x-auto scrollbar-hide space-x-8">
                    {[
                        { id: 'students', label: 'Students', icon: Users, count: 42 },
                        { id: 'curriculum', label: 'Curriculum', icon: BookOpen },
                        { id: 'quizzes', label: 'Quizzes', icon: FileText },
                        { id: 'analytics', label: 'Analytics', icon: BarChart3 }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                setSelectedStudent(null);
                            }}
                            className={`pb-4 text-xs font-black uppercase tracking-[0.2em] border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-400 hover:text-slate-600'} `}
                        >
                            <tab.icon className="w-4 h-4" /> {tab.label} {tab.count && `(${tab.count})`}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            <div className="transition-all duration-300">
                {activeTab === 'students' && (
                    <div className="space-y-6">
                        {!selectedStudent ? (
                            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                                <div className="p-6 border-b border-slate-100 flex justify-between items-center gap-4">
                                    <div className="relative flex-1 max-w-md">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="text"
                                            placeholder="Search by student name..."
                                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary-500 outline-none"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                    <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-all">
                                        <Plus className="w-4 h-4" /> Add Student
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                            <tr>
                                                <th className="p-6">Student Identity</th>
                                                <th className="p-6">Mastery Avg</th>
                                                <th className="p-6">Risk Profile</th>
                                                <th className="p-6 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {filteredStudents.map(student => (
                                                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer" onClick={() => setSelectedStudent(student)}>
                                                    <td className="p-6">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-black">
                                                                {student.name.charAt(0)}
                                                            </div>
                                                            <div>
                                                                <div className="font-bold text-slate-800 text-base">{student.name}</div>
                                                                <div className="text-xs text-slate-400 font-medium">{student.contact.email}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-6">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                                                                <div className={`h-full rounded-full ${student.avgScore > 80 ? 'bg-emerald-500' : student.avgScore > 60 ? 'bg-amber-400' : 'bg-red-500'} `} style={{ width: `${student.avgScore}% ` }}></div>
                                                            </div>
                                                            <span className="font-black text-slate-700">{student.avgScore}%</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-6">
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${student.riskLevel === 'Low' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'} `}>
                                                            {student.riskLevel} ({student.riskScore})
                                                        </span>
                                                    </td>
                                                    <td className="p-6 text-right">
                                                        <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                                                            <ChevronRight className="w-5 h-5" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                {/* Student Detail View */}
                                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-12 opacity-5">
                                        <Users className="w-48 h-48 text-slate-900" />
                                    </div>
                                    <button
                                        onClick={() => setSelectedStudent(null)}
                                        className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors mb-8 text-[10px] font-black uppercase tracking-widest group"
                                    >
                                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to List
                                    </button>

                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 relative z-10">
                                        <div className="flex items-center gap-6">
                                            <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-primary-600 to-indigo-700 flex items-center justify-center text-3xl font-black text-white shadow-xl shadow-primary-100">
                                                {selectedStudent.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h2 className="text-4xl font-black text-slate-800 tracking-tight mb-2">{selectedStudent.name}</h2>
                                                <div className="flex flex-wrap gap-4">
                                                    <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
                                                        <Mail className="w-4 h-4" /> {selectedStudent.contact.email}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
                                                        <Phone className="w-4 h-4" /> {selectedStudent.contact.phone}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-3">
                                            <button className="px-6 py-3 border-2 border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all">
                                                Message Parent
                                            </button>
                                            <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all">
                                                Assign Remedial
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-2 space-y-8">
                                        {/* Performance History */}
                                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-8 italic">Mastery Baseline History</h3>
                                            <div className="flex items-end gap-2 h-48 mb-6">
                                                {selectedStudent.recentScores.map((score: number, idx: number) => (
                                                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                                                        <div className="w-full relative">
                                                            <div
                                                                className={`w-full rounded-t-xl transition-all duration-700 group-hover:opacity-80 cursor-help ${score > 70 ? 'bg-emerald-400' : 'bg-red-400'} `}
                                                                style={{ height: `${score}% ` }}
                                                                title={`Quiz ${idx + 1}: ${score}% `}
                                                            ></div>
                                                        </div>
                                                        <span className="text-[10px] font-black text-slate-400 uppercase">Q{idx + 1}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                                                <div>
                                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Status Report</div>
                                                    <p className="text-sm text-slate-600 font-bold italic">"Student shows inconsistent performance in subtopic assessments. Osmosis remains a critical gap."</p>
                                                </div>
                                                <TrendingUp className="w-8 h-8 text-primary-200" />
                                            </div>
                                        </div>

                                        {/* Subtopic Drill-down */}
                                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-8 italic">Curriculum Mastery Drill-down</h3>
                                            <div className="space-y-4">
                                                {selectedStudent.gaps.map((gap: string) => (
                                                    <div key={gap} className="flex items-center justify-between p-6 bg-red-50/50 border border-red-100 rounded-3xl group hover:scale-[1.01] transition-all">
                                                        <div className="flex items-center gap-4">
                                                            <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
                                                                <AlertTriangle className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <h4 className="font-black text-slate-800 uppercase tracking-tight">{gap}</h4>
                                                                <p className="text-xs text-red-600 font-bold uppercase tracking-widest">Mastery: 32% (Critical)</p>
                                                            </div>
                                                        </div>
                                                        <button className="text-[10px] font-black text-primary-600 uppercase tracking-widest bg-white px-4 py-2 rounded-xl border border-red-200 shadow-sm">Fix Gap</button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-8">
                                        {/* Quick Stats Sidebar */}
                                        <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                                            <div className="absolute top-0 right-0 p-8 opacity-20 rotate-12 transition-transform group-hover:scale-125">
                                                <Activity className="w-20 h-20" />
                                            </div>
                                            <div className="relative z-10">
                                                <h3 className="text-sm font-black text-primary-400 uppercase tracking-[0.3em] mb-8 italic">Portability Metrics</h3>
                                                <div className="space-y-6">
                                                    <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                                        <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">Attendance</span>
                                                        <span className="text-3xl font-black italic leading-none">{selectedStudent.attendance}%</span>
                                                    </div>
                                                    <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                                        <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">GPA Trend</span>
                                                        <span className="text-3xl font-black italic leading-none text-emerald-400">↑ 3.2</span>
                                                    </div>
                                                    <div className="flex justify-between items-end">
                                                        <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">Medals</span>
                                                        <span className="text-xl font-black italic leading-none flex items-center gap-1">
                                                            <Award className="w-4 h-4 text-amber-400" /> 12
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Class Participation */}
                                        <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm">
                                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Edu Pulse</h3>
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                                    <div className="text-xs font-bold text-slate-600">Active in Library Gizmos</div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                                                    <div className="text-xs font-bold text-slate-400">Quiz 'Cells' - Not Started</div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                                                    <div className="text-xs font-bold text-slate-600">Flashcard Mastery: 85%</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'curriculum' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex justify-between items-center bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl">
                            <div>
                                <h3 className="text-2xl font-black tracking-tight">Class Curriculum</h3>
                                <p className="text-slate-400 text-sm font-medium mt-1 uppercase tracking-widest">Define topics, subtopics, and attach materials.</p>
                            </div>
                            <button
                                onClick={addTopic}
                                className="flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-primary-500/20 transition-all"
                            >
                                <Plus className="w-5 h-5" /> Add Topic
                            </button>
                        </div>

                        <div className="grid gap-6">
                            {topics.map(topic => (
                                <div key={topic.id} className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm group hover:border-primary-200 transition-all">
                                    <div className="bg-slate-50/50 px-8 py-6 flex justify-between items-center border-b border-slate-100">
                                        <h4 className="text-lg font-black text-slate-800 flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-primary-600">
                                                <BookOpen className="w-5 h-5" />
                                            </div>
                                            {topic.name}
                                        </h4>
                                        <button onClick={() => addSubtopic(topic.id)} className="text-[10px] font-black text-primary-600 hover:text-primary-700 flex items-center gap-2 uppercase tracking-widest">
                                            <Plus className="w-4 h-4" /> Add Subtopic
                                        </button>
                                    </div>
                                    <div className="p-8">
                                        {topic.subtopics.length === 0 ? (
                                            <p className="text-sm text-slate-400 italic text-center py-8">No subtopics defined yet.</p>
                                        ) : (
                                            <div className="grid gap-4">
                                                {topic.subtopics.map(sub => (
                                                    <div key={sub.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50/30 border border-slate-100 rounded-[1.5rem] hover:bg-white hover:border-primary-100 hover:shadow-sm transition-all">
                                                        <div>
                                                            <h5 className="font-black text-slate-700 text-base">{sub.name}</h5>
                                                            {sub.material ? (
                                                                <div className="flex items-center gap-2 mt-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full w-fit border border-emerald-100">
                                                                    <FileCheck className="w-3 h-3" /> {sub.material}
                                                                </div>
                                                            ) : (
                                                                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-2 ml-1">No materials uploaded</p>
                                                            )}
                                                        </div>
                                                        <div className="flex gap-3 mt-4 sm:mt-0">
                                                            <button
                                                                onClick={() => uploadMaterial(topic.id, sub.id)}
                                                                className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest bg-white border border-slate-200 px-5 py-2.5 rounded-xl hover:bg-slate-50 hover:text-slate-700 transition-all shadow-sm"
                                                            >
                                                                <Upload className="w-3 h-3" /> Upload
                                                            </button>
                                                            <button className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                                                                <Trash2 className="w-5 h-5" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'quizzes' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-gradient-to-br from-primary-600 to-indigo-700 p-10 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-12 opacity-10">
                                <FileText className="w-64 h-64" />
                            </div>
                            <div className="relative z-10 max-w-2xl">
                                <h3 className="text-3xl font-black tracking-tight mb-4">Quiz Studio Hub</h3>
                                <p className="text-primary-100 text-lg font-medium opacity-90 leading-relaxed mb-8">
                                    Unified workspace for manual building and AI-powered assessments. Map quizzes directly to syllabus subtopics for gap detection.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <button
                                        onClick={() => navigate('/teacher/quiz-studio')}
                                        className="bg-white text-slate-900 px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-white/10 hover:scale-105 transition-all"
                                    >
                                        Open Quiz Studio
                                    </button>
                                    <button className="bg-primary-500/30 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary-500/50 transition-all">
                                        Assign Existing
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="grid gap-6">
                            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 flex flex-col md:flex-row justify-between items-center hover:border-primary-200 hover:shadow-sm transition-all group">
                                <div className="flex items-center gap-6 mb-4 md:mb-0">
                                    <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 border border-amber-100">
                                        <FileText className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-800 tracking-tight">Human Body Systems Review</h3>
                                        <div className="flex gap-4 mt-1">
                                            <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest bg-amber-50 px-2 py-0.5 rounded">Draft</span>
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">• 15 Questions</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <button className="px-6 py-3 border-2 border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all">Edit</button>
                                    <button className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all group-hover:scale-105">
                                        <Play className="w-4 h-4 fill-current" /> Publish
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'analytics' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                { label: 'Class Avg Mastery', val: '62.8%', trend: '+4.2% this week', trendColor: 'text-emerald-500', icon: Award },
                                { label: 'Quiz Participation', val: '94.1%', trend: '39/42 students active', trendColor: 'text-slate-400', icon: Users },
                                { label: 'Remediation Status', val: '12 Active', trend: '8 gaps remaining', trendColor: 'text-amber-500', icon: Activity }
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm relative group hover:border-primary-200 transition-all">
                                    <div className="mb-4 p-3 bg-slate-50 rounded-2xl w-fit group-hover:bg-primary-50 transition-colors">
                                        <stat.icon className="w-6 h-6 text-slate-400 group-hover:text-primary-600 transition-colors" />
                                    </div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                                    <h3 className="text-3xl font-black text-slate-800 tracking-tight">{stat.val}</h3>
                                    <p className={`text-[10px] font-black uppercase tracking-widest mt-2 ${stat.trendColor}`}>
                                        {stat.trend}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Subtopic Heatmap */}
                            <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm relative overflow-hidden">
                                <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-10 italic">Subtopic Mastery Heatmap</h3>
                                <div className="overflow-x-auto">
                                    <div className="min-w-[400px]">
                                        <div className="grid grid-cols-6 gap-3 mb-4 text-[9px] font-black text-slate-400 border-b border-slate-50 pb-4 uppercase tracking-[0.2em]">
                                            <div className="text-left">Student</div>
                                            <div className="text-center">Cells</div>
                                            <div className="text-center">Matter</div>
                                            <div className="text-center">Energy</div>
                                            <div className="text-center">Genes</div>
                                            <div className="text-center">Health</div>
                                        </div>

                                        {[
                                            { name: 'Appiah, K.', status: [42, 65, 88, 31, 75] },
                                            { name: 'Asante, A.', status: [89, 92, 84, 95, 98] },
                                            { name: 'Osei, E.', status: [22, 45, 38, 12, 50] },
                                            { name: 'Mensah, D.', status: [95, 88, 92, 60, 40] },
                                            { name: 'Boateng, S.', status: [60, 55, 78, 82, 65] },
                                            { name: 'Adu, M.', status: [72, 85, 45, 90, 88] },
                                        ].map((row, idx) => (
                                            <div key={idx} className="grid grid-cols-6 gap-3 mb-2 group">
                                                <div className="text-[11px] font-black text-slate-700 flex items-center pr-2 group-hover:text-primary-600 transition-colors truncate italic">
                                                    {row.name}
                                                </div>
                                                {row.status.map((val, i) => {
                                                    const colorClass = val > 85 ? 'bg-emerald-500' : val > 70 ? 'bg-emerald-300' : val > 50 ? 'bg-amber-400' : val > 30 ? 'bg-red-300' : 'bg-red-500';
                                                    return (
                                                        <div
                                                            key={i}
                                                            title={`${row.name} - Mastery: ${val}%`}
                                                            className={`h-11 rounded-xl transition-all cursor-crosshair ${colorClass} flex items-center justify-center text-[10px] font-black text-white shadow-sm hover:scale-105 hover:ring-2 hover:ring-white`}
                                                        >
                                                            {val}%
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="mt-8 flex flex-wrap gap-4 text-[9px] font-black uppercase tracking-widest text-slate-400 border-t border-slate-50 pt-6">
                                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-500 rounded-lg"></div> Critical (&lt;30%)</div>
                                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-300 rounded-lg"></div> Weakness</div>
                                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-amber-400 rounded-lg"></div> Developing</div>
                                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-300 rounded-lg"></div> Competent</div>
                                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded-lg"></div> Mastered</div>
                                </div>
                            </div>

                            {/* Critical Gaps & Strategy */}
                            <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm">
                                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-10 italic flex items-center gap-3">
                                    <AlertTriangle className="w-5 h-5 text-red-500" />
                                    Remediation Intelligence
                                </h3>
                                <div className="space-y-6">
                                    {classGaps.slice(0, 2).map((gap, gi) => (
                                        <div key={gi} className={`flex items-center justify-between p-6 rounded-[2rem] group hover:scale-[1.02] transition-all ${gi === 0 ? 'bg-red-50/50 border border-red-100' : 'bg-amber-50/50 border border-amber-100'}`}>
                                            <div className="flex items-start gap-4">
                                                <div className={`mt-1 p-3 rounded-2xl ${gi === 0 ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                                                    <Users className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <h4 className="font-black text-slate-800 text-base uppercase tracking-tight">{gap.subtopic}</h4>
                                                    <p className={`text-[10px] font-black uppercase tracking-widest mt-1 ${gi === 0 ? 'text-red-600' : 'text-amber-600'}`}>{gap.affectedStudentIds.length} students struggling</p>
                                                </div>
                                            </div>
                                            <button className={`text-[9px] font-black text-primary-600 bg-white px-4 py-2 rounded-xl border shadow-sm uppercase tracking-widest ${gi === 0 ? 'border-red-200' : 'border-amber-200'}`}>Detail</button>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-10 pt-10 border-t border-slate-50">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 italic">Suggested Remediative Action</h4>
                                    <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-[2rem] text-sm text-indigo-900 leading-relaxed italic font-medium shadow-sm shadow-indigo-100/20">
                                        "Strategy: Deploy the 'Advanced Cellular Respiration' remedial quiz with integrated AI explanations. 12 students are flagged for immediate intervention."
                                    </div>
                                    <button className="w-full mt-6 bg-primary-600 hover:bg-primary-700 text-white font-black py-4 px-6 rounded-2xl text-[10px] uppercase tracking-widest shadow-xl shadow-primary-100 transition-all hover:scale-[1.02]">
                                        Execute Remediation Plan
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
