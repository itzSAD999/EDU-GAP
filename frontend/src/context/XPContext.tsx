/**
 * EduGap AI – XP & Gamification System
 *
 * Central hook that tracks XP, levels, streaks, and badges.
 * All quiz completions, remediations, and logins feed into this.
 *
 * XP Table (per PRD Section 5):
 *  Practice quiz correct answer   → +10 XP
 *  Official quiz completed         → +50 XP base + (score/total)*100 XP bonus
 *  Gap closed (mastery > 60%)     → +200 XP
 *  7-day streak                   → +500 XP bonus
 *  First login each day           → +20 XP
 *  Personal Library upload        → +15 XP
 */

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────
export interface XPEvent {
    reason: string;
    xp: number;
    timestamp: number;
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    unlockedAt?: number;
    icon: string;
}

interface XPContextValue {
    xp: number;
    level: number;
    xpToNextLevel: number;
    xpProgress: number; // 0–100 %
    streak: number;
    badges: Badge[];
    recentEvents: XPEvent[];
    addXP: (amount: number, reason: string) => void;
    completeQuiz: (score: number, total: number, type: 'practice' | 'official') => number;
    closeGap: (subtopic: string) => void;
    toast: { message: string; xp: number } | null;
    clearToast: () => void;
}

// ── XP formula ────────────────────────────────────────────────────────────────
export const XP_FOR_LEVEL = (level: number): number => Math.round(500 * Math.pow(1.35, level - 1));

export function levelFromXP(totalXP: number): { level: number; progress: number; toNext: number } {
    let level = 1;
    let accumulated = 0;
    while (true) {
        const needed = XP_FOR_LEVEL(level);
        if (accumulated + needed > totalXP) {
            const progress = Math.round(((totalXP - accumulated) / needed) * 100);
            return { level, progress, toNext: needed - (totalXP - accumulated) };
        }
        accumulated += needed;
        level++;
    }
}

// ── Badges catalogue ──────────────────────────────────────────────────────────
const BADGE_CATALOGUE: Badge[] = [
    { id: 'first_quiz', name: 'First Quiz', description: 'Completed your very first quiz', icon: '🎯' },
    { id: 'streak_3', name: '3-Day Streak', description: 'Logged in and practiced 3 days in a row', icon: '🔥' },
    { id: 'streak_7', name: '7-Day Streak', description: 'Maintained a 7-day practice streak', icon: '⚡' },
    { id: 'gap_closer', name: 'Gap Buster', description: 'Closed your first learning gap', icon: '🧠' },
    { id: 'science_i', name: 'Science Badge I', description: 'Achieved 80%+ mastery in Integrated Science', icon: '🔬' },
    { id: 'numeracy', name: 'Numeracy Expert', description: 'Achieved 75%+ mastery in Core Mathematics', icon: '📐' },
    { id: 'top_performer', name: 'Top Performer', description: 'Ranked in top 3 of your class leaderboard', icon: '🏆' },
    { id: 'library_10', name: 'Librarian', description: 'Uploaded 10 resources to your Personal Library', icon: '📚' },
    { id: 'level_10', name: 'Veteran Learner', description: 'Reached Level 10', icon: '🎖️' },
    { id: 'perfect_quiz', name: 'Perfect Score', description: 'Scored 100% on any quiz', icon: '💯' },
];

// ── Context ───────────────────────────────────────────────────────────────────
const XPContext = createContext<XPContextValue | null>(null);

export function XPProvider({ children }: { children: ReactNode }) {
    // Seed with Osmond Kwame's starting data from mockData
    const [xp, setXP] = useState(1240);
    const [streak] = useState(7);
    const [recentEvents, setEvents] = useState<XPEvent[]>([]);
    const [unlockedBadges, setUnlockedBadges] = useState<string[]>([
        'first_quiz', 'streak_3', 'streak_7', 'science_i', 'numeracy',
    ]);
    const [toast, setToast] = useState<{ message: string; xp: number } | null>(null);

    const { level, progress, toNext } = levelFromXP(xp);

    const clearToast = useCallback(() => setToast(null), []);

    const awardBadge = useCallback((badgeId: string) => {
        setUnlockedBadges(prev => {
            if (prev.includes(badgeId)) return prev;
            return [...prev, badgeId];
        });
    }, []);

    const addXP = useCallback((amount: number, reason: string) => {
        setXP(prev => prev + amount);
        setEvents(prev => [{ reason, xp: amount, timestamp: Date.now() }, ...prev.slice(0, 19)]);
        setToast({ message: reason, xp: amount });
        setTimeout(() => setToast(null), 3000);
    }, []);

    // Award level badges automatically
    useEffect(() => {
        if (level >= 10) awardBadge('level_10');
    }, [level, awardBadge]);

    const completeQuiz = useCallback((score: number, total: number, type: 'practice' | 'official'): number => {
        const base = type === 'official' ? 50 : 10;
        const bonus = Math.round((score / total) * (type === 'official' ? 100 : 40));
        const earned = base + bonus;
        addXP(earned, `${type === 'official' ? 'Official' : 'Practice'} Quiz — ${score}/${total}`);
        if (score === total) awardBadge('perfect_quiz');
        awardBadge('first_quiz');
        return earned;
    }, [addXP, awardBadge]);

    const closeGap = useCallback((subtopic: string) => {
        addXP(200, `Gap Closed — ${subtopic}`);
        awardBadge('gap_closer');
    }, [addXP, awardBadge]);

    const badges: Badge[] = BADGE_CATALOGUE.map(b => ({
        ...b,
        unlockedAt: unlockedBadges.includes(b.id) ? Date.now() : undefined,
    }));

    return (
        <XPContext.Provider value={{
            xp, level,
            xpToNextLevel: toNext,
            xpProgress: progress,
            streak, badges, recentEvents,
            addXP, completeQuiz, closeGap,
            toast, clearToast,
        }}>
            {children}
        </XPContext.Provider>
    );
}

export function useXP(): XPContextValue {
    const ctx = useContext(XPContext);
    if (!ctx) throw new Error('useXP must be used inside <XPProvider>');
    return ctx;
}
