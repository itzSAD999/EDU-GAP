import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, LogIn, ChevronRight, GraduationCap, ShieldCheck, Users } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student'); // Default mock role
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Temporary mock routing based on role selection
        if (role === 'admin') navigate('/admin/dashboard');
        else if (role === 'teacher') navigate('/teacher/dashboard');
        else navigate('/student/dashboard');
    };

    return (
        <div className="min-h-screen bg-netflix-black flex items-center justify-center p-6 relative overflow-hidden">
            {/* Back to Home — top left */}
            <Link
                to="/"
                className="fixed top-6 left-6 z-50 flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest group"
            >
                <span className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-all">
                    <ChevronRight className="w-4 h-4 rotate-180" />
                </span>
                Back to Home
            </Link>
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2000&auto=format&fit=crop"
                    className="w-full h-full object-cover opacity-20 scale-110"
                    alt="Background"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/80 to-netflix-black shadow-inner shadow-black"></div>
            </div>

            <div className="max-w-md w-full relative z-10 animate-in fade-in zoom-in-95 duration-700">
                <div className="netflix-card p-12 shadow-[0_0_100px_rgba(0,0,0,0.8)] border-white/5">
                    <div className="text-center mb-12">
                        <Link to="/" className="inline-flex items-center gap-2 text-netflix-red mb-10 group">
                            <BookOpen className="w-12 h-12 group-hover:scale-110 transition-transform" />
                            <span className="text-3xl font-black uppercase tracking-tighter text-white">EduGap AI</span>
                        </Link>
                        <h2 className="text-4xl font-black text-white tracking-tighter uppercase mb-4">Welcome Back</h2>
                        <p className="text-slate-500 font-medium uppercase tracking-widest text-[10px]">
                            Premium Educational Access
                        </p>
                    </div>

                    <form className="space-y-8" onSubmit={handleLogin}>
                        {/* Mock Role Selector for Development */}
                        <div className="space-y-4">
                            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">
                                Sign in as
                            </label>
                            <div className="grid grid-cols-3 gap-4">
                                {[
                                    { id: 'student', icon: <GraduationCap className="w-5 h-5" /> },
                                    { id: 'teacher', icon: <Users className="w-5 h-5" /> },
                                    { id: 'admin', icon: <ShieldCheck className="w-5 h-5" /> }
                                ].map((r) => (
                                    <button
                                        key={r.id}
                                        type="button"
                                        onClick={() => setRole(r.id)}
                                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all gap-2 ${role === r.id
                                            ? 'bg-netflix-red/10 border-netflix-red text-netflix-red shadow-[0_0_20px_rgba(229,9,20,0.15)]'
                                            : 'bg-black/40 border-white/5 text-slate-500 hover:border-white/10 hover:text-slate-300'
                                            }`}
                                    >
                                        {r.icon}
                                        <span className="text-[8px] font-black uppercase tracking-widest">{r.id}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="relative group">
                                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-netflix-red transition-colors" />
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-black/60 border border-white/5 rounded-[1.2rem] pl-16 pr-6 py-5 text-white placeholder-slate-600 focus:outline-none focus:border-netflix-red focus:ring-4 focus:ring-netflix-red/10 transition-all font-medium"
                                    placeholder="yourname@school.edu.gh"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div className="relative group">
                                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-netflix-red transition-colors" />
                                <input
                                    type="password"
                                    required
                                    className="w-full bg-black/60 border border-white/5 rounded-[1.2rem] pl-16 pr-6 py-5 text-white placeholder-slate-600 focus:outline-none focus:border-netflix-red focus:ring-4 focus:ring-netflix-red/10 transition-all font-medium"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between px-1">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative">
                                    <input type="checkbox" className="sr-only peer" />
                                    <div className="w-5 h-5 bg-white/5 border border-white/10 rounded-lg peer-checked:bg-netflix-red peer-checked:border-netflix-red transition-all"></div>
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 peer-checked:opacity-100 text-white transition-opacity">
                                        <LogIn className="w-3 h-3" />
                                    </div>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-300">Stay signed in</span>
                            </label>
                            <Link to="#" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-netflix-red transition-colors">
                                Reset Password
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="netflix-button-primary w-full py-6 text-sm uppercase tracking-widest shadow-netflix-red/20 group/btn"
                        >
                            Log In Securely <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="text-center mt-12 pt-10 border-t border-white/5">
                        <p className="text-sm font-medium text-slate-500">
                            New to the future?{' '}
                            <Link to="/register" className="font-black text-netflix-red hover:underline transition-all uppercase tracking-widest text-xs">
                                Apply to Join
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
