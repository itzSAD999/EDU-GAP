import { useState } from 'react';
import { Plus, X, Save } from 'lucide-react';

export default function QuizBuilder() {
    const [questions, setQuestions] = useState([
        { text: '', options: ['', '', '', ''], correct: 0, subtopic: '' }
    ]);

    const addQuestion = () => {
        setQuestions([...questions, { text: '', options: ['', '', '', ''], correct: 0, subtopic: '' }]);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Manual Quiz Builder</h1>
                    <p className="text-slate-500 mt-1">Create a new assessment from scratch.</p>
                </div>
                <div className="flex gap-2 text-sm font-medium">
                    <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">Save Draft</button>
                    <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg shadow-sm transition-colors flex items-center gap-2">
                        <Save className="w-4 h-4" /> Publish
                    </button>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Quiz Title</label>
                        <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="e.g. End of Term Science" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                        <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none">
                            <option>Integrated Science</option>
                            <option>Mathematics</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                {questions.map((q, qIndex) => (
                    <div key={qIndex} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative">
                        <button className="absolute top-4 right-4 text-slate-400 hover:text-danger"><X className="w-5 h-5" /></button>

                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-slate-800">Question {qIndex + 1}</h3>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <textarea
                                    className="w-full px-3 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                                    rows={3}
                                    placeholder="Type your question here..."
                                ></textarea>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Target Subtopic</label>
                                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm">
                                        <option>Select a subtopic to enable gap detection...</option>
                                        <option>1.2 The Cell Structure</option>
                                        <option>1.3 Photosynthesis</option>
                                    </select>
                                </div>

                                {q.options.map((_, oIndex) => (
                                    <div key={oIndex} className="flex flex-col gap-1">
                                        <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">Option {String.fromCharCode(65 + oIndex)}</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                                placeholder={`Option ${String.fromCharCode(65 + oIndex)} text`}
                                            />
                                            <button
                                                className={`w-10 flex-shrink-0 flex items-center justify-center rounded-lg border-2 transition-colors ${oIndex === q.correct ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 'border-slate-200 text-slate-400 hover:border-slate-300'}`}
                                                title="Mark as correct answer"
                                            >
                                                ✓
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}

                <div className="flex justify-center">
                    <button
                        onClick={addQuestion}
                        className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 px-6 rounded-xl font-bold transition-colors w-full border border-slate-300 border-dashed"
                    >
                        <Plus className="w-5 h-5" /> Add Question
                    </button>
                </div>
            </div>
        </div>
    );
}
