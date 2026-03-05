/**
 * EduGap AI – Daily Gap Sync System
 *
 * Runs automatically on first login each calendar day.
 * Shows an animated AI-driven "gap analysis" sequence, then surfaces
 * a delta summary: new gaps detected, gaps closed, mastery changes.
 *
 * Awards +20 XP for each daily login.
 * Uses localStorage('edugap_last_sync') to gate one run per day.
 */

import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Brain, Zap, ShieldCheck, TrendingUp, AlertTriangle,
    CheckCircle2, ChevronRight, X, Activity, Sparkles
} from 'lucide-react';
import { useXP } from '../context/XPContext';

// ── Types ─────────────────────────────────────────────────────────────────────
interface GapChange {
    topic: string;
    subject: string;
    type: 'new_gap' | 'closed' | 'improved' | 'declined';
    delta: number;          // e.g. −12% or +18%
}

// ── Mock analysis result (in production this comes from backend/AI) ───────────
function runGapAnalysis(): { changes: GapChange[]; gapsTotal: number; closed: number; xpEarned: number } {
    // Deterministic mock — rotates daily based on date
    const day = new Date().getDay(); // 0–6
    const allChanges: GapChange[] = [
        { topic: 'Cell Respiration', subject: 'Science', type: 'new_gap', delta: -18 },
        { topic: 'Algebraic Fractions', subject: 'Mathematics', type: 'improved', delta: +8 },
        { topic: 'Osmosis', subject: 'Science', type: 'closed', delta: +22 },
        { topic: 'Comprehension', subject: 'English', type: 'improved', delta: +5 },
        { topic: 'Plate Tectonics', subject: 'Science', type: 'declined', delta: -7 },
        { topic: 'Quadratic Equations', subject: 'Mathematics', type: 'new_gap', delta: -14 },
        { topic: 'Essay Structure', subject: 'English', type: 'improved', delta: +11 },
    ];
    const count = (day % 3) + 2;   // 2–4 changes per day
    const changes = allChanges.slice(0, count);
    const closed = changes.filter(c => c.type === 'closed').length;
    return { changes, gapsTotal: changes.filter(c => c.type === 'new_gap').length, closed, xpEarned: 20 };
}

// ── Stages ────────────────────────────────────────────────────────────────────
const STAGES = [
    { icon: <Brain className="w-8 h-8" />, label: 'Loading quiz history…', color: 'text-indigo-400' },
    { icon: <Activity className="w-8 h-8" />, label: 'Correlating mastery signals…', color: 'text-amber-400' },
    { icon: <Zap className="w-8 h-8" />, label: 'Running gap detection AI…', color: 'text-netflix-red' },
    { icon: <ShieldCheck className="w-8 h-8" />, label: 'Updating your Mastery Map…', color: 'text-emerald-400' },
];

// ── Helper: change type styling ───────────────────────────────────────────────
function changeStyle(type: GapChange['type']) {
    switch (type) {
        case 'new_gap': return { label: 'New Gap', badge: 'bg-netflix-red/10 text-netflix-red border-netflix-red/20', icon: <AlertTriangle className="w-3 h-3" /> };
        case 'closed': return { label: 'Closed', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', icon: <CheckCircle2 className="w-3 h-3" /> };
        case 'improved': return { label: 'Improved', badge: 'bg-indigo-500/10  text-indigo-400  border-indigo-500/20', icon: <TrendingUp className="w-3 h-3" /> };
        case 'declined': return { label: 'Declined', badge: 'bg-amber-500/10   text-amber-400   border-amber-500/20', icon: <AlertTriangle className="w-3 h-3" /> };
    }
}

// ── Main component ────────────────────────────────────────────────────────────
interface DailyGapSyncProps {
    /** Force the sync modal open (for testing) */
    forceOpen?: boolean;
}

export default function DailyGapSync({ forceOpen = false }: DailyGapSyncProps) {
    const { addXP } = useXP();
    const navigate = useNavigate();

    const [visible, setVisible] = useState(false);
    const [phase, setPhase] = useState<'syncing' | 'results'>('syncing');
    const [stageIdx, setStageIdx] = useState(0);
    const [result, setResult] = useState<ReturnType<typeof runGapAnalysis> | null>(null);

    // ── Gate: run once per calendar day ──────────────────────────────────────
    useEffect(() => {
        const today = new Date().toDateString();
        const last = localStorage.getItem('edugap_last_sync');
        if (forceOpen || last !== today) {
            setVisible(true);
            setPhase('syncing');
            setStageIdx(0);
        }
    }, [forceOpen]);

    // ── Stage animation: 800 ms per stage ────────────────────────────────────
    useEffect(() => {
        if (!visible || phase !== 'syncing') return;
        if (stageIdx >= STAGES.length) {
            // All stages done → compute result
            const r = runGapAnalysis();
            setResult(r);
            addXP(r.xpEarned, 'Daily Login — Gap Sync');
            setPhase('results');
            localStorage.setItem('edugap_last_sync', new Date().toDateString());
            return;
        }
        const t = setTimeout(() => setStageIdx(i => i + 1), 900);
        return () => clearTimeout(t);
    }, [visible, phase, stageIdx, addXP]);

    const dismiss = useCallback(() => setVisible(false), []);

    const goToMasteryMap = useCallback(() => {
        setVisible(false);
        navigate('/student/progress');
    }, [navigate]);

    if (!visible) return null;

    // ── Syncing screen ────────────────────────────────────────────────────────
    if (phase === 'syncing') {
        return (
            <div className="fixed inset-0 z-[300] bg-black/85 backdrop-blur-md flex items-center justify-center px-4">
                <div className="bg-[#0a0a0a] border border-white/10 rounded-[3rem] w-full max-w-md p-12 shadow-2xl space-y-10 animate-in zoom-in-95 fade-in duration-400">
                    {/* Pulsing AI orb */}
                    <div className="flex justify-center">
                        <div className="relative w-24 h-24">
                            <div className="absolute inset-0 bg-netflix-red/20 rounded-full animate-ping" />
                            <div className="absolute inset-2 bg-netflix-red/30 rounded-full animate-pulse" />
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-netflix-red to-indigo-600 flex items-center justify-center shadow-2xl shadow-netflix-red/30 relative">
                                <Brain className="w-10 h-10 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="text-center space-y-2">
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Daily Gap Sync</h2>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            AI is analysing your performance…
                        </p>
                    </div>

                    {/* Stage list */}
                    <div className="space-y-3">
                        {STAGES.map((s, i) => {
                            const done = i < stageIdx;
                            const active = i === stageIdx;
                            return (
                                <div
                                    key={i}
                                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-500 ${done ? 'bg-emerald-500/5 border-emerald-500/20'
                                        : active ? 'bg-white/5 border-white/10 scale-[1.02]'
                                            : 'border-white/5 opacity-30'
                                        }`}
                                >
                                    <div className={`flex-shrink-0 ${done ? 'text-emerald-400' : active ? s.color : 'text-slate-700'}`}>
                                        {done ? <CheckCircle2 className="w-6 h-6" /> : s.icon}
                                    </div>
                                    <span className={`text-xs font-black uppercase tracking-widest ${done ? 'text-emerald-400' : active ? 'text-white' : 'text-slate-700'}`}>
                                        {s.label}
                                    </span>
                                    {active && (
                                        <div className="ml-auto flex gap-1">
                                            {[0, 1, 2].map(j => (
                                                <div key={j} className="w-1.5 h-1.5 rounded-full bg-netflix-red animate-bounce" style={{ animationDelay: `${j * 150}ms` }} />
                                            ))}
                                        </div>
                                    )}
                                    {done && (
                                        <span className="ml-auto text-[9px] font-black text-emerald-600 uppercase tracking-widest">Done</span>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Progress bar */}
                    <div className="w-full bg-white/5 rounded-full h-1 overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-netflix-red to-indigo-500 rounded-full transition-all duration-700"
                            style={{ width: `${(stageIdx / STAGES.length) * 100}%` }}
                        />
                    </div>
                </div>
            </div>
        );
    }

    // ── Results screen ────────────────────────────────────────────────────────
    if (phase === 'results' && result) {
        return (
            <div className="fixed inset-0 z-[300] bg-black/85 backdrop-blur-md flex items-center justify-center px-4">
                <div className="bg-[#0a0a0a] border border-white/10 rounded-[3rem] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-500">
                    {/* Header gradient */}
                    <div className="bg-gradient-to-r from-indigo-900/60 via-netflix-black to-netflix-red/20 p-10 text-center border-b border-white/5 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10">
                            <Sparkles className="w-full h-full object-cover" />
                        </div>
                        <div className="relative z-10">
                            <div className="text-4xl mb-3">
                                {result.closed > 0 ? '🎉' : result.gapsTotal > 0 ? '⚠️' : '✅'}
                            </div>
                            <h2 className="text-xl font-black text-white uppercase tracking-tighter mb-1">Sync Complete</h2>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </p>
                        </div>
                    </div>

                    <div className="p-8 space-y-6">
                        {/* KPI row */}
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { val: result.gapsTotal, label: 'New Gaps', color: result.gapsTotal > 0 ? 'text-netflix-red' : 'text-slate-400' },
                                { val: result.closed, label: 'Gaps Closed', color: result.closed > 0 ? 'text-emerald-400' : 'text-slate-400' },
                                { val: `+${result.xpEarned}`, label: 'XP Earned', color: 'text-amber-400' },
                            ].map((k, i) => (
                                <div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                                    <div className={`text-2xl font-black tracking-tighter ${k.color}`}>{k.val}</div>
                                    <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-0.5">{k.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Change list */}
                        <div className="space-y-2 max-h-52 overflow-y-auto pr-1 scrollbar-hide">
                            {result.changes.map((c, i) => {
                                const s = changeStyle(c.type);
                                return (
                                    <div key={i} className="flex items-center gap-3 p-3 bg-white/3 border border-white/5 rounded-xl">
                                        <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[8px] font-black uppercase tracking-widest flex-shrink-0 ${s.badge}`}>
                                            {s.icon} {s.label}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-xs font-black text-white truncate">{c.topic}</div>
                                            <div className="text-[8px] font-black text-slate-600 uppercase">{c.subject}</div>
                                        </div>
                                        <span className={`text-xs font-black flex-shrink-0 ${c.delta > 0 ? 'text-emerald-400' : 'text-netflix-red'}`}>
                                            {c.delta > 0 ? '+' : ''}{c.delta}%
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* CTA buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={goToMasteryMap}
                                className="flex-1 flex items-center justify-center gap-2 py-4 bg-netflix-red text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-600 active:scale-95 transition-all shadow-lg shadow-netflix-red/20"
                            >
                                <TrendingUp className="w-4 h-4" /> View Mastery Map
                            </button>
                            <button
                                onClick={dismiss}
                                className="px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-500 hover:text-white transition-all"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {result.gapsTotal > 0 && (
                            <button
                                onClick={() => { setVisible(false); navigate('/student/practice'); }}
                                className="w-full flex items-center justify-center gap-2 py-3 border border-amber-500/20 rounded-2xl text-amber-400 font-black text-xs uppercase tracking-widest hover:bg-amber-500/10 transition-all"
                            >
                                <Zap className="w-4 h-4" /> Start Gap Practice Now <ChevronRight className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    return null;
}
