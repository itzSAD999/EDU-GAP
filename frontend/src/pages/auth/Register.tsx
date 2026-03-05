import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, ChevronRight, User, GraduationCap, School } from 'lucide-react';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const navigate = useNavigate();

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        // Auto-login: go straight to the appropriate dashboard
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
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop"
                    className="w-full h-full object-cover opacity-20 scale-110"
                    alt="Background"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/80 to-netflix-black"></div>
            </div>

            <div className="max-w-2xl w-full relative z-10 animate-in fade-in zoom-in-95 duration-700">
                <div className="netflix-card p-12 shadow-[0_0_100px_rgba(0,0,0,0.8)] border-white/5">
                    <div className="text-center mb-12">
                        <Link to="/" className="inline-flex items-center gap-2 text-netflix-red mb-10 group">
                            <BookOpen className="w-12 h-12 group-hover:scale-110 transition-transform" />
                            <span className="text-3xl font-black uppercase tracking-tighter text-white">EduGap AI</span>
                        </Link>
                        <h2 className="text-4xl font-black text-white tracking-tighter uppercase mb-2 leading-none">Create Your Space</h2>
                        <p className="text-slate-500 font-medium uppercase tracking-[0.3em] text-[10px]">
                            Join the Educational Revolution
                        </p>
                    </div>

                    <form className="grid md:grid-cols-2 gap-10" onSubmit={handleRegister}>
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">
                                    Choose Your Account Type
                                </label>
                                <div className="space-y-3">
                                    {[
                                        { id: 'student', label: 'Student', icon: <GraduationCap className="w-5 h-5" /> },
                                        { id: 'teacher', label: 'Teacher', icon: <User className="w-5 h-5" /> },
                                        { id: 'admin', label: 'School Admin', icon: <School className="w-5 h-5" /> }
                                    ].map((r) => (
                                        <button
                                            key={r.id}
                                            type="button"
                                            onClick={() => setRole(r.id)}
                                            className={`w-full flex items-center gap-5 p-5 rounded-2xl border transition-all ${role === r.id
                                                ? 'bg-netflix-red/10 border-netflix-red text-white shadow-[0_0_20px_rgba(229,9,20,0.15)]'
                                                : 'bg-black/40 border-white/5 text-slate-500 hover:border-white/10'
                                                }`}
                                        >
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${role === r.id ? 'bg-netflix-red text-white' : 'bg-white/5 text-slate-500'
                                                }`}>
                                                {r.icon}
                                            </div>
                                            <span className="text-sm font-black uppercase tracking-widest">{r.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {role === 'student' && (
                                <div className="space-y-4 pt-6 animate-in slide-in-from-top-4 duration-500">
                                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">
                                        Academic Level Focus
                                    </label>
                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            { id: 'jhs', label: 'BECE / JHS' },
                                            { id: 'shs', label: 'WASSCE / SHS' }
                                        ].map((level) => (
                                            <button
                                                key={level.id}
                                                type="button"
                                                className="bg-black/40 border border-white/5 p-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white hover:border-white/20 transition-all hover:bg-white/5"
                                            >
                                                {level.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-6">
                                <div className="group relative">
                                    <label className="block text-[8px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2 px-2 group-focus-within:text-netflix-red transition-colors">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-black/60 border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-netflix-red focus:ring-4 focus:ring-netflix-red/10 transition-all font-medium"
                                        placeholder="Kwesi Mensah"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                                <div className="group relative">
                                    <label className="block text-[8px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2 px-2 group-focus-within:text-netflix-red transition-colors">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full bg-black/60 border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-netflix-red focus:ring-4 focus:ring-netflix-red/10 transition-all font-medium"
                                        placeholder="kwesi@school.edu.gh"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                                <div className="group relative">
                                    <label className="block text-[8px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2 px-2 group-focus-within:text-netflix-red transition-colors">Secure Password</label>
                                    <input
                                        type="password"
                                        required
                                        className="w-full bg-black/60 border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-netflix-red focus:ring-4 focus:ring-netflix-red/10 transition-all font-medium"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="netflix-button-primary w-full py-6 text-sm uppercase tracking-widest shadow-netflix-red/20 group/btn mt-4"
                            >
                                CREATE ACCOUNT <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </form>

                    <div className="text-center mt-12 pt-10 border-t border-white/5">
                        <p className="text-sm font-medium text-slate-500">
                            Already have access?{' '}
                            <Link to="/login" className="font-black text-netflix-red hover:underline transition-all uppercase tracking-widest text-xs">
                                Log In Securely
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
