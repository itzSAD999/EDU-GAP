import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Bell, Check, Trash2, ShieldAlert,
    Info, Trophy, CheckCircle, AlertTriangle, AlertCircle
} from 'lucide-react';
import { useNotifications, type NotificationType } from '../context/NotificationContext';

const getIconForType = (type: NotificationType) => {
    switch (type) {
        case 'info': return <Info className="w-4 h-4 text-blue-400" />;
        case 'success': return <CheckCircle className="w-4 h-4 text-emerald-400" />;
        case 'warning': return <AlertTriangle className="w-4 h-4 text-amber-400" />;
        case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />;
        case 'alert': return <ShieldAlert className="w-4 h-4 text-netflix-red" />;
        case 'xp': return <Trophy className="w-4 h-4 text-amber-500" />;
        default: return <Bell className="w-4 h-4 text-slate-400" />;
    }
};

const getBgForType = (type: NotificationType) => {
    switch (type) {
        case 'info': return 'bg-blue-500/10 border-blue-500/20';
        case 'success': return 'bg-emerald-500/10 border-emerald-500/20';
        case 'warning': return 'bg-amber-500/10 border-amber-500/20';
        case 'error': return 'bg-red-500/10 border-red-500/20';
        case 'alert': return 'bg-netflix-red/10 border-netflix-red/20';
        case 'xp': return 'bg-amber-500/10 border-amber-500/20';
        default: return 'bg-white/5 border-white/10';
    }
};

const timeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + 'y ago';
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + 'mo ago';
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + 'd ago';
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + 'h ago';
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + 'm ago';
    return 'Just now';
};

export default function NotificationsDropdown() {
    const navigate = useNavigate();
    const { notifications, unreadCount, markAsRead, markAllAsRead, removeNotification } = useNotifications();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleNotificationClick = (id: string, link?: string) => {
        markAsRead(id);
        if (link) {
            navigate(link);
            setIsOpen(false);
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Bell Trigger */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`relative p-2 rounded-xl transition-all ${isOpen ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-netflix-red rounded-full border-2 border-[#0a0a0a] animate-pulse" />
                )}
            </button>

            {/* Dropdown Panel */}
            {isOpen && (
                <div className="absolute right-0 top-full mt-3 w-80 sm:w-96 bg-[#111] border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/50">
                        <h3 className="font-black text-sm text-white tracking-widest uppercase">Notifications <span className="text-netflix-red">{unreadCount > 0 ? `(${unreadCount})` : ''}</span></h3>
                        {unreadCount > 0 && (
                            <button
                                onClick={markAllAsRead}
                                className="text-[10px] font-bold text-slate-400 hover:text-white uppercase tracking-widest transition-colors flex items-center gap-1"
                            >
                                <Check className="w-3 h-3" /> Mark all read
                            </button>
                        )}
                    </div>

                    <div className="max-h-[400px] overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="p-8 text-center flex flex-col items-center">
                                <Bell className="w-8 h-8 text-slate-600 mb-3" />
                                <p className="text-sm font-medium text-slate-400 tracking-tight">You're all caught up!</p>
                            </div>
                        ) : (
                            <div className="flex flex-col divide-y divide-white/5">
                                {notifications.map(n => (
                                    <div
                                        key={n.id}
                                        className={`group relative p-4 hover:bg-white/5 transition-colors cursor-pointer ${n.read ? 'opacity-70' : ''}`}
                                        onClick={() => handleNotificationClick(n.id, n.link)}
                                    >
                                        <div className="flex gap-4">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border ${getBgForType(n.type)}`}>
                                                {getIconForType(n.type)}
                                            </div>
                                            <div className="flex-1 min-w-0 pr-8">
                                                <div className="flex items-center justify-between mb-1">
                                                    <h4 className={`text-sm font-bold truncate ${n.read ? 'text-slate-300' : 'text-white'}`}>{n.title}</h4>
                                                </div>
                                                <p className="text-xs text-slate-400 font-medium leading-snug line-clamp-2">{n.message}</p>
                                                <div className="mt-2 flex items-center gap-2">
                                                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{timeAgo(n.createdAt)}</span>
                                                    {!n.read && <span className="w-1.5 h-1.5 bg-netflix-red rounded-full" />}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <button
                                            onClick={(e) => { e.stopPropagation(); removeNotification(n.id); }}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-600 hover:text-netflix-red hover:bg-netflix-red/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                                            title="Delete notification"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="p-3 border-t border-white/5 bg-black/50">
                        <button className="w-full py-2 text-xs font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors">
                            View All Notifications
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
