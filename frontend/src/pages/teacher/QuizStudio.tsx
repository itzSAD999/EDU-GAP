import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Sparkles,
    Plus,
    Save,
    ChevronRight,
    Brain,
    Layout,
    Check,
    ArrowLeft,
    Trash2,
    Copy,
    Settings,
    Eye
} from 'lucide-react';

type Question = {
    id: string;
    text: string;
    options: string[];
    correct: number;
    subtopic: string;
    explanation?: string;
};

export default function QuizStudio({ initialMode }: { initialMode?: 'manual' | 'ai' }) {
    const navigate = useNavigate();
    const [mode, setMode] = useState<'manual' | 'ai'>(initialMode || 'manual');
    const [isGenerating, setIsGenerating] = useState(false);
    const [quizTitle, setQuizTitle] = useState('');
    const [subject, setSubject] = useState('Science');
    const [questions, setQuestions] = useState<Question[]>([
        { id: '1', text: '', options: ['', '', '', ''], correct: 0, subtopic: '' }
    ]);

    const addQuestion = () => {
        const newId = (questions.length + 1).toString();
        setQuestions([...questions, { id: newId, text: '', options: ['', '', '', ''], correct: 0, subtopic: '' }]);
    };

    const removeQuestion = (id: string) => {
        if (questions.length > 1) {
            setQuestions(questions.filter(q => q.id !== id));
        }
    };

    const handleGenerateAI = (e: React.FormEvent) => {
        e.preventDefault();
        setIsGenerating(true);
        // Mock AI generation
        setTimeout(() => {
            const aiQuestions: Question[] = [
                {
                    id: 'ai-1',
                    text: 'Which organelle is responsible for cellular respiration?',
                    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Vacuole'],
                    correct: 1,
                    subtopic: 'Cell Biology',
                    explanation: 'Mitochondria are the powerhouses of the cell where ATP is produced.'
                },
                {
                    id: 'ai-2',
                    text: 'What is the primary function of the cell wall in plant cells?',
                    options: ['Photosynthesis', 'Support and Protection', 'Protein Synthesis', 'Storage'],
                    correct: 1,
                    subtopic: 'Plant Biology',
                    explanation: 'The cell wall provides structural support and protection for plant cells.'
                }
            ];
            setQuestions(aiQuestions);
            setIsGenerating(false);
            setMode('manual'); // Switch to manual to allow editing of AI results
        }, 2000);
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-20">
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-8 rounded-3xl shadow-sm border border-slate-200 gap-6">
                <div>
                    <button
                        onClick={() => navigate('/teacher/dashboard')}
                        className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors mb-4 text-xs font-bold uppercase tracking-widest group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
                    </button>
                    <div className="flex items-center gap-3 mb-1">
                        <div className="p-2 bg-primary-100 rounded-xl">
                            <Brain className="w-6 h-6 text-primary-600" />
                        </div>
                        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Quiz <span className="text-primary-600">Studio</span></h1>
                    </div>
                    <p className="text-slate-500 font-medium">unified assessment workspace for educators.</p>
                </div>

                <div className="flex items-center gap-3 bg-slate-100 p-1.5 rounded-2xl">
                    <button
                        onClick={() => setMode('manual')}
                        className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${mode === 'manual' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <Layout className="w-4 h-4" /> Manual Build
                    </button>
                    <button
                        onClick={() => setMode('ai')}
                        className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${mode === 'ai' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <Sparkles className="w-4 h-4" /> AI Generator
                    </button>
                </div>

                <div className="flex gap-3">
                    <button className="p-3 border border-slate-200 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all">
                        <Eye className="w-5 h-5" />
                    </button>
                    <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all">
                        <Save className="w-4 h-4" /> Publish Quiz
                    </button>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Editor Section */}
                <div className="lg:col-span-2 space-y-8">
                    {mode === 'manual' ? (
                        <div className="space-y-8">
                            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                                <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter mb-8 border-b border-slate-100 pb-4 flex items-center gap-3">
                                    <Settings className="w-5 h-5 text-slate-400" /> General Info
                                </h2>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Quiz Title</label>
                                        <input
                                            type="text"
                                            value={quizTitle}
                                            onChange={(e) => setQuizTitle(e.target.value)}
                                            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none font-bold"
                                            placeholder="e.g. End of Term Science"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Subject Category</label>
                                        <select
                                            value={subject}
                                            onChange={(e) => setSubject(e.target.value)}
                                            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none font-bold"
                                        >
                                            <option>Integrated Science</option>
                                            <option>Mathematics</option>
                                            <option>English Language</option>
                                            <option>Social Studies</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {questions.map((q, idx) => (
                                    <div key={q.id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative group hover:border-primary-200 transition-all">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-black text-slate-500">
                                                    Q{idx + 1}
                                                </div>
                                                <h3 className="font-black text-slate-800 uppercase tracking-tighter">Question Details</h3>
                                            </div>
                                            <button
                                                onClick={() => removeQuestion(q.id)}
                                                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="space-y-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">The Question</label>
                                                <textarea
                                                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none font-bold resize-none"
                                                    rows={2}
                                                    placeholder="Enter question text..."
                                                ></textarea>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-6">
                                                {q.options.map((_, oIdx) => (
                                                    <div key={oIdx} className="space-y-1">
                                                        <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Option {String.fromCharCode(65 + oIdx)}</label>
                                                        <div className="flex gap-2">
                                                            <input
                                                                type="text"
                                                                className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm font-bold"
                                                                placeholder="Option text..."
                                                            />
                                                            <button
                                                                className={`w-10 rounded-xl border-2 flex items-center justify-center transition-all ${q.correct === oIdx ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 'border-slate-100 text-slate-300 hover:border-slate-200'}`}
                                                            >
                                                                <Check className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Subtopic Mapping</label>
                                                    <select className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm font-bold">
                                                        <option>General Science</option>
                                                        <option>1.2 Cell Structures</option>
                                                        <option>1.3 Photosynthesis</option>
                                                    </select>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Point Value</label>
                                                    <input
                                                        type="number"
                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm font-bold"
                                                        defaultValue={1}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <button
                                    onClick={addQuestion}
                                    className="w-full py-6 border-2 border-dashed border-slate-200 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-400 font-black uppercase tracking-widest hover:border-primary-500 hover:text-primary-600 transition-all bg-white"
                                >
                                    <Plus className="w-5 h-5" /> Add New Question
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-sm overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-12 opacity-5">
                                <Sparkles className="w-48 h-48 text-primary-600" />
                            </div>
                            <div className="relative z-10">
                                <h2 className="text-3xl font-black text-slate-800 italic uppercase tracking-tighter mb-2">AI Quiz <span className="text-primary-600">Generator</span></h2>
                                <p className="text-slate-500 font-medium mb-12">Instantly convert curriculum standards into high-quality assessments.</p>

                                <form onSubmit={handleGenerateAI} className="space-y-10">
                                    <div className="grid md:grid-cols-2 gap-10">
                                        <div className="space-y-6">
                                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] border-b border-slate-100 pb-3">Parameters</h3>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Syllabus Topic</label>
                                                    <select className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none font-bold">
                                                        <option>1. Diversity of Matter</option>
                                                        <option>2. Human Body Systems</option>
                                                        <option>3. Cycles of Life</option>
                                                    </select>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Primary Subtopic</label>
                                                    <select className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none font-bold bg-primary-50/50">
                                                        <option>1.2 The Cell Structure</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] border-b border-slate-100 pb-3">Preferences</h3>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Complexity Level</label>
                                                    <div className="grid grid-cols-3 gap-3">
                                                        {['EASY', 'MID', 'HARD'].map(lv => (
                                                            <button
                                                                type="button"
                                                                key={lv}
                                                                className={`py-3 rounded-xl text-[10px] font-black border-2 transition-all ${lv === 'MID' ? 'bg-primary-50 border-primary-500 text-primary-700' : 'border-slate-100 text-slate-400 hover:border-slate-200'}`}
                                                            >
                                                                {lv}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Question Count</label>
                                                    <input
                                                        type="number"
                                                        defaultValue={10}
                                                        className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none font-bold"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isGenerating}
                                        className="w-full py-6 bg-gradient-to-r from-primary-600 to-indigo-700 text-white rounded-[2rem] font-black text-lg uppercase tracking-widest shadow-xl shadow-primary-200 hover:scale-[1.02] transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:grayscale"
                                    >
                                        {isGenerating ? (
                                            <>
                                                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                                Synthesizing Curriculum...
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles className="w-6 h-6" />
                                                Generate Smart Quiz
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar Section */}
                <div className="space-y-8">
                    {/* Stats Card */}
                    <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-20 rotate-12 transition-transform group-hover:scale-125">
                            <Layout className="w-20 h-20" />
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-sm font-black text-primary-400 uppercase tracking-[0.3em] mb-8 italic">Draft Summary</h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                    <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">Total Items</span>
                                    <span className="text-3xl font-black italic leading-none">{questions.length}</span>
                                </div>
                                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                    <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">Est. Duration</span>
                                    <span className="text-3xl font-black italic leading-none">{questions.length * 1.5}m</span>
                                </div>
                                <div className="flex justify-between items-end">
                                    <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">Topics Covered</span>
                                    <span className="text-xl font-black italic leading-none">2</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Assistant Sidebar */}
                    <div className="bg-primary-50 p-8 rounded-[3rem] border border-primary-100">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-primary-600 rounded-xl">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <h3 className="font-black text-primary-900 uppercase tracking-tighter">AI Assistant</h3>
                        </div>
                        <div className="space-y-6">
                            <div className="p-4 bg-white rounded-2xl border border-primary-200 shadow-sm relative group cursor-pointer hover:border-primary-500 transition-all">
                                <h4 className="text-[10px] font-black text-primary-600 uppercase tracking-widest mb-1">Optimize Wording</h4>
                                <p className="text-xs text-slate-600 font-bold leading-relaxed">Let AI rewrite questions for better clarity and alignment with Bloom's Taxonomy.</p>
                                <ChevronRight className="w-4 h-4 text-primary-300 absolute right-4 top-1/2 -translate-y-1/2 group-hover:translate-x-1 transition-transform" />
                            </div>
                            <div className="p-4 bg-white rounded-2xl border border-primary-200 shadow-sm relative group cursor-pointer hover:border-primary-500 transition-all">
                                <h4 className="text-[10px] font-black text-primary-600 uppercase tracking-widest mb-1">Generate Explanations</h4>
                                <p className="text-xs text-slate-600 font-bold leading-relaxed">Auto-create detailed answer rationales for students.</p>
                                <ChevronRight className="w-4 h-4 text-primary-300 absolute right-4 top-1/2 -translate-y-1/2 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </div>

                    {/* Batch Actions */}
                    <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Batch Actions</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <button className="flex items-center justify-center gap-2 p-4 bg-slate-50 text-slate-600 rounded-2xl text-[10px] font-black uppercase hover:bg-slate-100 transition-all">
                                <Copy className="w-3 h-3" /> Duplicate
                            </button>
                            <button
                                onClick={() => setQuestions([{ id: '1', text: '', options: ['', '', '', ''], correct: 0, subtopic: '' }])}
                                className="flex items-center justify-center gap-2 p-4 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase hover:bg-red-100 transition-all"
                            >
                                <Trash2 className="w-3 h-3" /> Clear All
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
