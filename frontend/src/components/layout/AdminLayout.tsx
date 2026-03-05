import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, Users, FileText, Settings,
    LogOut, ShieldCheck, ChevronLeft, ChevronRight, Menu, X,
    Sparkles as SparklesIcon
} from 'lucide-react';
import OnboardingGuide from '../OnboardingGuide';
import NotificationsDropdown from '../NotificationsDropdown';

export default function AdminLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [showTour, setShowTour] = useState(false);

    const handleSignOut = () => navigate('/login');

    const navLinks = [
        { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview', tourId: 'nav-admin-dashboard' },
        { to: '/admin/teachers', icon: Users, label: 'Staff', tourId: 'nav-admin-staff' },
        { to: '/admin/reports', icon: FileText, label: 'Reports', tourId: 'nav-admin-reports' },
        { to: '/admin/settings', icon: Settings, label: 'Configurations', tourId: 'nav-admin-settings' },
    ];

    const sidebarW = collapsed ? 'md:w-20' : 'md:w-64';
    const contentML = collapsed ? 'md:ml-20' : 'md:ml-64';
    const headerL = collapsed ? 'md:left-20' : 'md:left-64';

    return (
        <div className="min-h-screen flex bg-netflix-black text-white">

            {/* Mobile overlay */}
            {mobileOpen && (
                <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden" onClick={() => setMobileOpen(false)} />
            )}

            {/* Sidebar */}
            <nav className={`
                fixed top-0 left-0 h-full z-50 bg-[#0a0a0a] border-r border-white/5 flex flex-col transition-all duration-300
                ${sidebarW}
                ${mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'}
            `}>
                {/* Logo row */}
                <div className="flex items-center justify-between p-5 border-b border-white/5 h-16 flex-shrink-0">
                    {!collapsed && (
                        <Link to="/admin/dashboard" className="text-xl font-black text-netflix-red tracking-tighter flex items-center gap-2">
                            EDUGAP <span className="text-[9px] bg-white text-black px-2 py-0.5 rounded uppercase tracking-normal">Admin</span>
                        </Link>
                    )}
                    <button
                        onClick={() => setCollapsed(c => !c)}
                        className="hidden md:flex w-8 h-8 rounded-lg bg-white/5 border border-white/10 items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-all ml-auto"
                        title={collapsed ? 'Expand' : 'Collapse'}
                    >
                        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                    </button>
                    <button onClick={() => setMobileOpen(false)} className="md:hidden text-slate-500 hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Nav links */}
                <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {navLinks.map(({ to, icon: Icon, label, tourId }) => {
                        const active = location.pathname === to || location.pathname.startsWith(to + '/');
                        return (
                            <Link
                                key={to}
                                to={to}
                                data-tour={tourId}
                                onClick={() => setMobileOpen(false)}
                                title={collapsed ? label : undefined}
                                className={`relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${active ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                            >
                                {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-netflix-red rounded-r-full shadow-[0_0_8px_rgba(229,9,20,0.8)]" />}
                                <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-netflix-red' : 'group-hover:text-netflix-red'} transition-colors`} />
                                {!collapsed && <span className="text-xs font-black uppercase tracking-widest truncate">{label}</span>}
                                {collapsed && (
                                    <div className="absolute left-full ml-3 px-3 py-2 bg-[#1a1a1a] border border-white/10 text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                                        {label}
                                    </div>
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Footer */}
                {!collapsed ? (
                    <div className="p-4 border-t border-white/5 flex-shrink-0">
                        <Link to="/admin/profile" className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group mb-1">
                            <div className="w-9 h-9 rounded-lg bg-slate-800 border border-white/10 flex items-center justify-center font-black group-hover:scale-105 transition-transform flex-shrink-0">A</div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-black truncate">Administrator</p>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Root Access</p>
                            </div>
                        </Link>
                        <button onClick={handleSignOut} className="flex w-full items-center gap-3 px-2 py-3 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest rounded-xl hover:bg-white/5">
                            <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                    </div>
                ) : (
                    <div className="p-3 border-t border-white/5 flex-shrink-0 space-y-2">
                        <Link to="/admin/profile" title="Profile" className="flex justify-center">
                            <div className="w-9 h-9 rounded-lg bg-slate-800 border border-white/10 flex items-center justify-center font-black">A</div>
                        </Link>
                        <button onClick={handleSignOut} title="Sign Out" className="flex justify-center w-full py-2 text-slate-500 hover:text-white transition-colors">
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </nav>

            {/* Main content */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${contentML}`}>
                <header className={`fixed top-0 right-0 h-16 z-40 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5 px-5 flex items-center justify-between transition-all duration-300 ${headerL} left-0 md:left-auto`}>
                    <div className="flex items-center gap-4">
                        <button onClick={() => setMobileOpen(true)} className="md:hidden p-2 text-slate-500 hover:text-white transition-colors">
                            <Menu className="w-5 h-5" />
                        </button>
                        <div className="hidden md:flex items-center gap-2 bg-netflix-red/10 px-3 py-1 rounded border border-netflix-red/20">
                            <ShieldCheck className="w-3.5 h-3.5 text-netflix-red" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-netflix-red">Secure Session</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setShowTour(true)}
                            title="Platform Tour"
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20 hover:text-indigo-300 rounded-full transition-all text-[9px] font-black uppercase tracking-widest"
                        >
                            <SparklesIcon className="w-3 h-3" />
                            <span className="hidden sm:inline">Tour</span>
                        </button>
                        <NotificationsDropdown />
                        <div className="text-right hidden sm:block">
                            <p className="text-xs font-black text-white uppercase tracking-widest">Lincoln High</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Access: Full</p>
                        </div>
                        <Link to="/admin/profile" className="w-8 h-8 rounded-lg bg-slate-800 border border-white/10 flex items-center justify-center font-black hover:scale-105 transition-transform">A</Link>
                    </div>
                </header>

                <main className="flex-1 pt-16 overflow-y-auto">
                    <OnboardingGuide forceOpen={showTour} onClose={() => setShowTour(false)} />
                    <div className="px-5 md:px-10 py-8 max-w-[1600px] mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>

            {/* Mobile bottom nav */}
            <div className="fixed bottom-0 left-0 right-0 md:hidden bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/5 z-40 flex">
                {navLinks.map(({ to, icon: Icon, label }) => {
                    const active = location.pathname.startsWith(to);
                    return (
                        <Link key={to} to={to} className={`flex-1 flex flex-col items-center py-3 gap-1 transition-colors ${active ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                            <Icon className={`w-5 h-5 ${active ? 'text-netflix-red' : ''}`} />
                            <span className="text-[8px] font-black uppercase tracking-widest">{label.split(' ')[0]}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
