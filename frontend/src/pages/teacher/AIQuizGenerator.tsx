import { useState } from 'react';
import { Sparkles, Check, ChevronRight } from 'lucide-react';

export default function AIQuizGenerator() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [generated, setGenerated] = useState(false);

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        setIsGenerating(true);
        // Mock API call
        setTimeout(() => {
            setIsGenerating(false);
            setGenerated(true);
        }, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-gradient-to-r from-primary-700 to-indigo-800 p-8 rounded-2xl shadow-sm text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <Sparkles className="w-8 h-8 text-primary-300" />
                        <h1 className="text-3xl font-extrabold tracking-tight">AI Quiz Generator</h1>
                    </div>
                    <p className="text-primary-100 max-w-xl text-lg opacity-90">
                        Instantly build subtopic-mapped assessments using GPT-4 Turbo. Set your parameters, and let EduGap do the heavy lifting.
                    </p>
                </div>
            </div>

            {!generated ? (
                <form className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200" onSubmit={handleGenerate}>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <h3 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-2">Curriculum Parameters</h3>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
                                <select className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none">
                                    <option>Integrated Science (JHS)</option>
                                    <option>Mathematics (JHS)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Topic</label>
                                <select className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none">
                                    <option>1. Human Body Systems</option>
                                    <option>2. Matter and Energy</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Target Subtopic</label>
                                <select className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none bg-primary-50 border-primary-200 text-primary-900">
                                    <option>1.2 The Cell Structure and Organelles</option>
                                </select>
                                <p className="text-xs text-slate-500 mt-2">Questions will be mapped to this subtopic for Gap Detection.</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h3 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-2">Generation Settings</h3>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Question Count</label>
                                <div className="flex gap-3">
                                    {[5, 10, 15, 20].map(num => (
                                        <label key={num} className="flex-1">
                                            <input type="radio" name="count" className="hidden peer" defaultChecked={num === 10} />
                                            <div className="text-center py-2 px-3 border border-slate-200 rounded-lg cursor-pointer peer-checked:bg-primary-50 peer-checked:border-primary-500 peer-checked:text-primary-700 font-medium transition-colors">
                                                {num}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Difficulty Level</label>
                                <div className="grid grid-cols-3 gap-3">
                                    <label className="flex-1">
                                        <input type="radio" name="diff" className="hidden peer" />
                                        <div className="text-center py-2 border border-slate-200 rounded-lg cursor-pointer peer-checked:bg-emerald-50 peer-checked:border-emerald-500 peer-checked:text-emerald-700 font-medium transition-colors">Easy</div>
                                    </label>
                                    <label className="flex-1">
                                        <input type="radio" name="diff" className="hidden peer" defaultChecked />
                                        <div className="text-center py-2 border border-slate-200 rounded-lg cursor-pointer peer-checked:bg-amber-50 peer-checked:border-amber-500 peer-checked:text-amber-700 font-medium transition-colors">Medium</div>
                                    </label>
                                    <label className="flex-1">
                                        <input type="radio" name="diff" className="hidden peer" />
                                        <div className="text-center py-2 border border-slate-200 rounded-lg cursor-pointer peer-checked:bg-red-50 peer-checked:border-red-500 peer-checked:text-red-700 font-medium transition-colors">Hard</div>
                                    </label>
                                </div>
                            </div>

                            <div className="pt-6">
                                <button
                                    disabled={isGenerating}
                                    type="submit"
                                    className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-md flex items-center justify-center gap-3 text-lg"
                                >
                                    {isGenerating ? (
                                        <>
                                            <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Generating Context...
                                        </>
                                    ) : (
                                        <> Generate 10 Questions <ChevronRight className="w-5 h-5" /> </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            ) : (
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                                <Check className="w-6 h-6 text-success" /> Generation Complete
                            </h2>
                            <p className="text-slate-500 mt-1">Review and edit the questions before saving to your quiz bank.</p>
                        </div>
                        <div className="flex gap-3">
                            <button onClick={() => setGenerated(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50">Discard</button>
                            <button className="px-4 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 shadow-sm">Save & Edit</button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Mock Generated Question */}
                        <div className="p-6 border border-slate-200 rounded-xl relative group">
                            <span className="absolute top-4 right-4 text-xs font-bold text-slate-400">Q1</span>
                            <h3 className="font-bold text-lg text-slate-800 mb-4 pr-8">Which organelle is considered the "powerhouse" of the cell, responsible for generating most of its ATP?</h3>

                            <div className="grid md:grid-cols-2 gap-3">
                                <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600">A) Nucleus</div>
                                <div className="p-3 border-2 border-emerald-500 rounded-lg bg-emerald-50 text-emerald-800 font-medium">B) Mitochondria (Correct)</div>
                                <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600">C) Ribosome</div>
                                <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600">D) Golgi Apparatus</div>
                            </div>

                            <div className="mt-4 p-4 bg-primary-50 border border-primary-100 rounded-lg text-sm text-primary-800">
                                <strong>AI Explanation:</strong> Mitochondria generate most of the chemical energy needed to power the cell's biochemical reactions in the form of adenosine triphosphate (ATP).
                            </div>
                        </div>

                        {/* Mock Generated Question 2 */}
                        <div className="p-6 border border-slate-200 rounded-xl relative">
                            <span className="absolute top-4 right-4 text-xs font-bold text-slate-400">Q2</span>
                            <h3 className="font-bold text-lg text-slate-800 mb-4 pr-8">What is the primary function of ribosomes in a plant cell?</h3>

                            <div className="grid md:grid-cols-2 gap-3">
                                <div className="p-3 border-2 border-emerald-500 rounded-lg bg-emerald-50 text-emerald-800 font-medium">A) Protein Synthesis (Correct)</div>
                                <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600">B) Photosynthesis</div>
                                <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600">C) Lipid Production</div>
                                <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-600">D) Waste Storage</div>
                            </div>

                            <div className="mt-4 p-4 bg-primary-50 border border-primary-100 rounded-lg text-sm text-primary-800">
                                <strong>AI Explanation:</strong> Ribosomes are the cellular structures responsible for translating mRNA into proteins, a crucial process known as protein synthesis.
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
