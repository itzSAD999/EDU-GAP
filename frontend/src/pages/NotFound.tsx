import { Link } from 'react-router-dom';
import { BookOpen, ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-netflix-black text-white flex flex-col items-center justify-center px-8 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-netflix-red/5 rounded-full blur-[150px]" />
            </div>

            {/* Brand */}
            <div className="absolute top-8 left-8 flex items-center gap-2 text-netflix-red">
                <BookOpen className="w-8 h-8" />
                <span className="text-xl font-black uppercase tracking-tighter text-white">EduGap AI</span>
            </div>

            <div className="relative z-10 text-center max-w-2xl">
                {/* Error Code */}
                <div className="relative mb-8">
                    <div className="text-[180px] font-black leading-none tracking-tighter text-white/5 select-none absolute inset-0 flex items-center justify-center">
                        404
                    </div>
                    <div className="relative z-10 text-[120px] md:text-[180px] font-black leading-none tracking-tighter text-netflix-red italic">
                        404
                    </div>
                </div>

                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-netflix-red/10 border border-netflix-red/20 px-6 py-2 rounded-full mb-8">
                    <span className="w-2 h-2 rounded-full bg-netflix-red animate-ping" />
                    <span className="text-[10px] font-black text-netflix-red uppercase tracking-[0.4em]">Page Not Found</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic mb-4 leading-none">
                    No signal <span className="text-netflix-red">detected.</span>
                </h1>

                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-12 max-w-md mx-auto">
                    The page you're looking for doesn't exist or has been moved. Let's get you back on track.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/"
                        className="flex items-center justify-center gap-2 bg-netflix-red text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white hover:text-netflix-red transition-all shadow-2xl shadow-netflix-red/20"
                    >
                        <Home className="w-4 h-4" /> Return Home
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center justify-center gap-2 bg-white/5 text-slate-400 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-white/10 hover:border-white/30 hover:text-white transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" /> Go Back
                    </button>
                </div>

                {/* Quick links */}
                <div className="mt-12 flex flex-wrap justify-center gap-4 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    <Link to="/login" className="hover:text-white transition-colors">Log In</Link>
                    <span className="text-white/10">·</span>
                    <Link to="/register" className="hover:text-white transition-colors">Register</Link>
                    <span className="text-white/10">·</span>
                    <Link to="/student/dashboard" className="hover:text-white transition-colors">Student Dashboard</Link>
                    <span className="text-white/10">·</span>
                    <Link to="/teacher/dashboard" className="hover:text-white transition-colors">Teacher Dashboard</Link>
                </div>
            </div>
        </div>
    );
}
