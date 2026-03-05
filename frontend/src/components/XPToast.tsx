/**
 * EduGap AI – XP Toast Overlay
 * Mounts at root level. Reads from XPContext and shows animated XP popups.
 */
import { useXP } from '../context/XPContext';
import { Zap, TrendingUp } from 'lucide-react';

export default function XPToast() {
    const { toast, xp, level, xpProgress } = useXP();

    if (!toast) return null;

    return (
        <div className="fixed bottom-24 right-6 z-[999] pointer-events-none animate-in fade-in slide-in-from-bottom-4 duration-400">
            <div className="bg-[#0a0a0a] border border-indigo-500/40 rounded-2xl px-6 py-4 shadow-2xl shadow-indigo-500/20 flex items-center gap-4 min-w-[240px]">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0">
                    <Zap className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-indigo-400 font-black text-lg leading-none">+{toast.xp} XP</span>
                        <div className="flex items-center gap-1 text-slate-500">
                            <TrendingUp className="w-3 h-3" />
                            <span className="text-[9px] font-black uppercase tracking-widest">Lv.{level}</span>
                        </div>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest truncate">{toast.message}</p>
                </div>
            </div>
            {/* Progress bar */}
            <div className="mt-2 bg-white/5 rounded-full h-1 overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all duration-700"
                    style={{ width: `${xpProgress}%` }}
                />
            </div>
            <div className="flex justify-between mt-1 px-1">
                <span className="text-[8px] font-black text-slate-700 uppercase">{xp.toLocaleString()} XP total</span>
                <span className="text-[8px] font-black text-slate-700 uppercase">{xpProgress}% to Lv.{level + 1}</span>
            </div>
        </div>
    );
}
