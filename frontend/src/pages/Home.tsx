import { Link } from 'react-router-dom';
import {
    BookOpen,
    ArrowRight,
    ShieldCheck,
    TrendingUp,
    BrainCircuit,
    Sparkles,
    Activity
} from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-netflix-black font-sans text-white overflow-x-hidden">
            {/* Cinematic Navbar */}
            <nav className="bg-gradient-to-b from-netflix-black to-transparent px-8 py-6 flex justify-between items-center fixed top-0 left-0 right-0 z-[100] backdrop-blur-sm">
                <div className="flex items-center gap-2 text-netflix-red group cursor-pointer">
                    <BookOpen className="w-10 h-10 group-hover:scale-110 transition-transform" />
                    <span className="text-2xl font-black uppercase tracking-tighter">EduGap AI</span>
                </div>
                <div className="flex items-center gap-10">
                    <div className="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <Link to="#" className="hover:text-white transition-colors">Curriculum</Link>
                        <Link to="#" className="hover:text-white transition-colors">Schools</Link>
                        <Link to="#" className="hover:text-white transition-colors">Pricing</Link>
                    </div>
                    <div className="flex items-center gap-6">
                        <Link to="/login" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Log In</Link>
                        <Link to="/register" className="netflix-button-primary py-3 px-8 text-xs">
                            GET STARTED
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Immersive Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/40 to-netflix-black z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover scale-110 animate-pulse duration-[10000ms]"
                    alt="Hero Background"
                />

                <div className="relative z-20 max-w-6xl mx-auto px-8 text-center">
                    <div className="inline-flex items-center gap-3 px-6 py-2 bg-netflix-red/20 text-netflix-red border border-netflix-red/30 rounded-full mb-10 animate-in fade-in slide-in-from-bottom-4">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">AI-Powered Personalized Learning</span>
                    </div>

                    <h1 className="text-7xl lg:text-[8rem] font-black tracking-tighter leading-[0.85] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 uppercase">
                        Master your<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-netflix-red via-netflix-red to-white">Curriculum.</span>
                    </h1>

                    <p className="text-xl lg:text-2xl text-slate-300 mb-16 max-w-3xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000">
                        Detect learning gaps at the <span className="text-white font-bold">subtopic level</span> and close them with AI-prescribed, spaced-repetition practice kits.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-in fade-in slide-in-from-bottom-12 duration-1000">
                        <Link to="/register" className="netflix-button-primary py-6 px-16 text-lg tracking-tighter shadow-[0_0_50px_rgba(229,9,20,0.3)] group">
                            START FREE TRIAL <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button className="netflix-button-secondary py-6 px-12 text-lg tracking-tighter">
                            EXPLORE CURRICULUM
                        </button>
                    </div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                    <div className="w-1 h-12 bg-gradient-to-t from-netflix-red to-transparent rounded-full"></div>
                </div>
            </section>

            {/* Curriculum Showcase Carousel */}
            <section className="py-32 px-12 space-y-12">
                <div className="flex justify-between items-end max-w-7xl mx-auto px-2">
                    <div>
                        <p className="text-netflix-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">Official Syllabus</p>
                        <h2 className="text-5xl font-black tracking-tighter uppercase">Master Curriculum</h2>
                    </div>
                    <Link to="#" className="text-xs font-black text-slate-500 hover:text-white transition-colors">VIEW ALL SUBJECTS</Link>
                </div>

                <div className="flex gap-8 overflow-x-auto hide-scrollbar pb-10 px-2">
                    {[
                        { name: 'Integrated Science', topics: '42 Subtopics', image: 'https://images.unsplash.com/photo-1544391682-17196a09ad7d?q=80&w=800&auto=format&fit=crop' },
                        { name: 'Core Mathematics', topics: '38 Subtopics', image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop' },
                        { name: 'English Language', topics: '25 Subtopics', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop' },
                        { name: 'Elective Physics', topics: '40 Subtopics', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop' },
                        { name: 'Government', topics: '15 Subtopics', image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=800&auto=format&fit=crop' },
                    ].map((item, i) => (
                        <div key={i} className="netflix-card flex-shrink-0 w-[400px] group cursor-pointer border-white/5 relative overflow-hidden h-[550px]">
                            <img src={item.image} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-1000" />
                            <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent"></div>
                            <div className="absolute inset-0 p-10 flex flex-col justify-end">
                                <span className="text-xs font-black text-netflix-red uppercase tracking-[0.3em] mb-4 opacity-0 group-hover:opacity-100 transition-opacity">WAEC Verified</span>
                                <h3 className="text-3xl font-black mb-2 tracking-tight uppercase group-hover:text-netflix-red transition-all">{item.name}</h3>
                                <p className="text-slate-400 font-bold mb-8">{item.topics}</p>
                                <button className="netflix-button-primary bg-white text-black py-4 text-xs font-black shadow-none scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all">
                                    EXPLORE SUBJECT
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Feature Blocks */}
            <section className="py-40 bg-netflix-gray relative overflow-hidden">
                <div className="absolute top-0 right-0 p-40 opacity-5">
                    <BrainCircuit className="w-[500px] h-[500px]" />
                </div>
                <div className="max-w-7xl mx-auto px-12 relative z-10">
                    <div className="grid md:grid-cols-2 gap-32 items-center">
                        <div>
                            <p className="text-netflix-red font-black uppercase tracking-[0.4em] text-[10px] mb-6">Gap Detection</p>
                            <h2 className="text-6xl font-black tracking-tighter uppercase mb-8 leading-tight">Identify exactly<br />what you don't know</h2>
                            <p className="text-xl text-slate-400 font-medium leading-relaxed mb-12">
                                Our AI engine analyzes your quiz performance at the microscopic level. We don't just say you're weak in Science; we tell you exactly which subtopic needs attention.
                            </p>
                            <div className="space-y-8">
                                {[
                                    { icon: <Activity className="w-6 h-6" />, title: 'Real-time Heatmaps', desc: 'Visualize your mastery across the entire syllabus.' },
                                    { icon: <TrendingUp className="w-6 h-6" />, title: 'Exam Readiness', desc: 'Get predicted grades based on current learning gaps.' },
                                    { icon: <ShieldCheck className="w-6 h-6" />, title: 'WAEC Standard', desc: 'All questions curated for JHS & SHS curriculum.' }
                                ].map((feature, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-netflix-red border border-white/10 group-hover:bg-netflix-red group-hover:text-white transition-all">
                                            {feature.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black uppercase tracking-tight mb-2">{feature.title}</h4>
                                            <p className="text-slate-500 font-medium">{feature.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-netflix-red blur-[150px] opacity-10"></div>
                            <div className="netflix-card p-12 border-netflix-red/20 shadow-[0_0_80px_rgba(229,9,20,0.1)] relative z-10 scale-110">
                                <div className="flex justify-between items-center mb-12">
                                    <h5 className="font-black uppercase tracking-widest text-[10px] text-slate-500">Mastery Map</h5>
                                    <span className="text-netflix-red font-black text-xs">TOP 5%</span>
                                </div>
                                <div className="space-y-8">
                                    {[75, 92, 45, 88].map((w, i) => (
                                        <div key={i} className="space-y-3">
                                            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full ${w < 50 ? 'bg-netflix-red' : 'bg-emerald-500'} transition-all duration-[2000ms] ease-out`}
                                                    style={{ width: `${w}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-12 pt-10 border-t border-white/5 text-center">
                                    <Link to="/register" className="text-xs font-black uppercase tracking-widest hover:text-netflix-red transition-colors">Start your journey</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-40 text-center px-12">
                <div className="max-w-4xl mx-auto space-y-12">
                    <h2 className="text-7xl font-black tracking-tighter uppercase leading-none">Ready to lead<br />the class?</h2>
                    <p className="text-2xl text-slate-400 font-medium">Join 500+ students already closing their gaps with EduGap AI.</p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                        <Link to="/register" className="netflix-button-primary py-6 px-20 text-xl tracking-tighter">
                            GET STARTED FOR FREE
                        </Link>
                        <button className="netflix-button-secondary py-6 px-16 text-xl tracking-tighter">
                            FOR SCHOOLS
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 border-t border-white/5 px-12 bg-black">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="flex items-center gap-3 text-netflix-red">
                        <BookOpen className="w-8 h-8" />
                        <span className="text-xl font-black uppercase tracking-tighter text-white">EduGap AI</span>
                    </div>
                    <div className="flex gap-16 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        <Link to="#" className="hover:text-white transition-colors">Terms</Link>
                        <Link to="#" className="hover:text-white transition-colors">Privacy</Link>
                        <Link to="#" className="hover:text-white transition-colors">Support</Link>
                        <Link to="#" className="hover:text-white transition-colors">About</Link>
                    </div>
                    <p className="text-xs font-bold text-slate-700 italic">© 2026 EduGap AI. Built for Ghanaian Excellence.</p>
                </div>
            </footer>
        </div>
    );
}
