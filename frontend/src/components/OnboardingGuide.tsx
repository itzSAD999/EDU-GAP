/**
 * EduGap AI – Interactive Spotlight Onboarding Tour
 *
 * Mobile game–style tutorial:
 * • Full-screen dark overlay with a glowing cutout over the real UI element
 * • Tooltip card positioned beside the target element with an animated arrow
 * • Pulsing ring around the highlighted element
 * • "Tap anywhere else" advances — just like Clash of Clans / Duolingo tutorials
 *
 * Targets real DOM elements via data-tour="..." attributes.
 * Falls back to a centred card when no DOM target exists for a step.
 */

import {
    useState, useEffect, useRef,
    useCallback
} from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
    ChevronRight, ChevronLeft, X,
    LayoutDashboard, Brain, TrendingUp, BookOpen,
    ClipboardList, Zap, Award, Users, Sparkles
} from 'lucide-react';

// ── Tour step definition ───────────────────────────────────────────────────────
interface TourStep {
    id: string;
    target: string | null;          // data-tour value, or null for full-screen card
    navigate?: string;              // route to navigate to before showing this step
    title: string;
    body: string;
    icon: React.ReactNode;
    color: string;                  // tailwind text color
    tooltipSide: 'right' | 'left' | 'bottom' | 'center';
    action?: string;                // label for the CTA instead of "Next"
}

const STUDENT_STEPS: TourStep[] = [
    {
        id: 'welcome', target: null, navigate: '/student/dashboard',
        title: '👋 Welcome to EduGap AI!',
        body: 'Let\'s take a quick tour of your student dashboard. Tap "Next" to begin.',
        icon: <Sparkles className="w-8 h-8" />, color: 'text-indigo-400', tooltipSide: 'center', action: 'Start Tour →',
    },
    {
        id: 'step-dashboard', target: 'nav-dashboard', navigate: '/student/dashboard',
        title: '🏠 Dashboard',
        body: 'Your home base. See your gap alerts, today\'s study plan, XP, streak, and quick-access cards.',
        icon: <LayoutDashboard className="w-8 h-8" />, color: 'text-white', tooltipSide: 'right',
    },
    {
        id: 'step-practice', target: 'nav-practice', navigate: '/student/dashboard',
        title: '⚡ Practice Kit',
        body: 'AI generates quiz sessions targeting your exact gaps. Hit "Start Review" to dive in.',
        icon: <Zap className="w-8 h-8" />, color: 'text-amber-400', tooltipSide: 'right',
    },
    {
        id: 'step-progress', target: 'nav-progress', navigate: '/student/dashboard',
        title: '📊 Your Mastery Map',
        body: 'Track every subtopic across National Curriculum, School Work, and your Personal Space. 🔴 gap, 🟡 developing, 🟢 mastered.',
        icon: <TrendingUp className="w-8 h-8" />, color: 'text-emerald-400', tooltipSide: 'right',
    },
    {
        id: 'step-assignments', target: 'nav-assignments', navigate: '/student/dashboard',
        title: '📋 Official Assignments',
        body: 'Teacher-assigned quizzes appear here. Deadlines are strict — once submitted, scores are locked.',
        icon: <ClipboardList className="w-8 h-8" />, color: 'text-netflix-red', tooltipSide: 'right',
    },
    {
        id: 'step-learning', target: 'nav-learn', navigate: '/student/dashboard',
        title: '📖 Learning Centre',
        body: 'Deep-dive into any topic before you practice. Video lessons, interactive explanations, and AI summaries.',
        icon: <BookOpen className="w-8 h-8" />, color: 'text-indigo-400', tooltipSide: 'right',
    },
    {
        id: 'step-library', target: null, navigate: '/student/class/1',
        title: '📚 Personal Library',
        body: 'In Class Space, upload your own notes and flashcards. Earn +15 XP per upload!',
        icon: <Brain className="w-8 h-8" />, color: 'text-purple-400', tooltipSide: 'center',
    },
    {
        id: 'step-xp', target: null, navigate: '/student/dashboard',
        title: '⭐ XP & Achievements',
        body: 'Every quiz and gap closure earns XP. Level up to unlock badges and climb the regional leaderboard.',
        icon: <Award className="w-8 h-8" />, color: 'text-amber-400', tooltipSide: 'center',
    },
    {
        id: 'done', target: null, navigate: '/student/dashboard',
        title: '🎉 You\'re All Set!',
        body: 'Your AI runs gap detection after every quiz. Hit "Start Learning" and let\'s close those gaps!',
        icon: <Sparkles className="w-8 h-8" />, color: 'text-netflix-red', tooltipSide: 'center', action: '🚀 Start Learning',
    },
];

const TEACHER_STEPS: TourStep[] = [
    {
        id: 'welcome', target: null, navigate: '/teacher/dashboard',
        title: '👨‍🏫 Welcome, Educator!',
        body: 'EduGap AI gives you microscopic insight into every student\'s learning gaps. Let\'s explore your toolset.',
        icon: <Sparkles className="w-8 h-8" />, color: 'text-indigo-400', tooltipSide: 'center', action: 'Start Tour →',
    },
    {
        id: 'step-dashboard', target: 'nav-teacher-dashboard', navigate: '/teacher/dashboard',
        title: '🏠 Overview',
        body: 'Your command center. View upcoming assignments, recent AI generations, and high-level class performance.',
        icon: <LayoutDashboard className="w-8 h-8" />, color: 'text-white', tooltipSide: 'right',
    },
    {
        id: 'step-classes', target: 'nav-teacher-classes', navigate: '/teacher/dashboard',
        title: '👥 My Classes',
        body: 'Manage your student rosters, view individual persistent profiles, and send direct faculty directives.',
        icon: <Users className="w-8 h-8" />, color: 'text-amber-400', tooltipSide: 'right',
    },
    {
        id: 'step-analytics', target: 'nav-teacher-analytics', navigate: '/teacher/dashboard',
        title: '📈 Class Analytics',
        body: 'Microscopic gap analysis. See exactly which subtopics are failing across the entire cohort in real-time.',
        icon: <TrendingUp className="w-8 h-8" />, color: 'text-emerald-400', tooltipSide: 'right',
    },
    {
        id: 'step-quiz', target: 'nav-teacher-quiz', navigate: '/teacher/dashboard',
        title: '📝 Quiz Builder',
        body: 'Manually assemble assessments from the national question bank, tagging each question to specific curriculum nodes.',
        icon: <BookOpen className="w-8 h-8" />, color: 'text-indigo-400', tooltipSide: 'right',
    },
    {
        id: 'step-ai', target: 'nav-teacher-ai', navigate: '/teacher/dashboard',
        title: '✨ AI Generator',
        body: 'The real magic. Upload a syllabus or paste text, and the AI will auto-generate a full quiz with distractors and explanations within seconds.',
        icon: <Brain className="w-8 h-8" />, color: 'text-purple-400', tooltipSide: 'right',
    },
    {
        id: 'step-curriculum', target: 'nav-teacher-curriculum', navigate: '/teacher/dashboard',
        title: '📋 Curriculum',
        body: 'Map your term plans to the official GES standards so the AI knows exactly what to measure.',
        icon: <ClipboardList className="w-8 h-8" />, color: 'text-netflix-red', tooltipSide: 'right',
    },
    {
        id: 'done', target: null, navigate: '/teacher/dashboard',
        title: '🎉 Ready to Teach!',
        body: 'The AI will handle the rote gap detection. You handle the teaching. Let\'s get started!',
        icon: <Sparkles className="w-8 h-8" />, color: 'text-netflix-red', tooltipSide: 'center', action: '🚀 Launch',
    },
];

const ADMIN_STEPS: TourStep[] = [
    {
        id: 'welcome', target: null, navigate: '/admin/dashboard',
        title: '🏫 Welcome to Admin View',
        body: 'Oversee your entire institution\'s performance, staff, and system configurations.',
        icon: <Sparkles className="w-8 h-8" />, color: 'text-indigo-400', tooltipSide: 'center', action: 'Start Tour →',
    },
    {
        id: 'step-dashboard', target: 'nav-admin-dashboard', navigate: '/admin/dashboard',
        title: '🏠 Institution Overview',
        body: 'High-level metrics: total active students, global gap closure rates, and regional ranking.',
        icon: <LayoutDashboard className="w-8 h-8" />, color: 'text-white', tooltipSide: 'right',
    },
    {
        id: 'step-staff', target: 'nav-admin-staff', navigate: '/admin/dashboard',
        title: '👥 Staff Management',
        body: 'Onboard new teachers, assign them to classes, and monitor their engagement with the AI tools.',
        icon: <Users className="w-8 h-8" />, color: 'text-amber-400', tooltipSide: 'right',
    },
    {
        id: 'step-reports', target: 'nav-admin-reports', navigate: '/admin/dashboard',
        title: '📄 Official Reports',
        body: 'Generate and export termly performance dossiers for parents or district officials.',
        icon: <ClipboardList className="w-8 h-8" />, color: 'text-emerald-400', tooltipSide: 'right',
    },
    {
        id: 'step-settings', target: 'nav-admin-settings', navigate: '/admin/dashboard',
        title: '⚙️ Configurations',
        body: 'Set academic terms, update institutional branding, and configure SSO integrations.',
        icon: <Zap className="w-8 h-8" />, color: 'text-purple-400', tooltipSide: 'right',
    },
    {
        id: 'done', target: null, navigate: '/admin/dashboard',
        title: '🎉 System Ready',
        body: 'You have full situational awareness of your school. Let\'s optimize learning.',
        icon: <Sparkles className="w-8 h-8" />, color: 'text-netflix-red', tooltipSide: 'center', action: '🚀 Enter Dashboard',
    },
];

// ── Geometry helpers ──────────────────────────────────────────────────────────
const PAD = 12; // spotlight padding around the target element

function getRect(target: string | null): DOMRect | null {
    if (!target) return null;
    const el = document.querySelector(`[data-tour="${target}"]`);
    if (!el) return null;
    return el.getBoundingClientRect();
}

// ── Arrowhead SVG ────────────────────────────────────────────────────────────
function Arrow({ side }: { side: 'right' | 'left' | 'bottom' }) {
    if (side === 'right') return (
        <svg className="absolute -left-3 top-6 w-4 h-6 text-[#111] drop-shadow-lg" viewBox="0 0 16 24" fill="currentColor">
            <polygon points="16,0 16,24 0,12" />
        </svg>
    );
    if (side === 'left') return (
        <svg className="absolute -right-3 top-6 w-4 h-6 text-[#111] drop-shadow-lg" viewBox="0 0 16 24" fill="currentColor">
            <polygon points="0,0 0,24 16,12" />
        </svg>
    );
    return (
        <svg className="absolute -top-3 left-8 w-6 h-4 text-[#111] drop-shadow-lg" viewBox="0 0 24 16" fill="currentColor">
            <polygon points="0,16 24,16 12,0" />
        </svg>
    );
}

// ── Component ─────────────────────────────────────────────────────────────────
interface OnboardingGuideProps {
    onClose?: () => void;
    forceOpen?: boolean;
}

export default function OnboardingGuide({ onClose, forceOpen = false }: OnboardingGuideProps) {
    const navigate = useNavigate();

    // Determine user role and corresponding steps based on current URL
    const isTeacher = location.pathname.startsWith('/teacher');
    const isAdmin = location.pathname.startsWith('/admin');
    const STEPS = isTeacher ? TEACHER_STEPS : isAdmin ? ADMIN_STEPS : STUDENT_STEPS;
    const cacheKey = `edugap_onboarded_${isTeacher ? 'teacher' : isAdmin ? 'admin' : 'student'}`;
    const homeRoute = STEPS[STEPS.length - 1].navigate!;

    const [visible, setVisible] = useState(false);
    const [step, setStep] = useState(0);
    const [rect, setRect] = useState<DOMRect | null>(null);
    const [ready, setReady] = useState(false);
    const rafRef = useRef<number | null>(null);

    // ── Show / hide logic ───────────────────────────────────────────────────
    useEffect(() => {
        const seen = localStorage.getItem(cacheKey);
        if (forceOpen || !seen) { setVisible(true); setStep(0); }
    }, [forceOpen, cacheKey]);

    // ── Navigate & find element ─────────────────────────────────────────────
    useEffect(() => {
        if (!visible) return;
        const current = STEPS[step];
        setReady(false);

        if (current.navigate) navigate(current.navigate);

        // Poll for the element after navigation (up to 2 s)
        let tries = 0;
        const poll = () => {
            const r = getRect(current.target);
            if (r) { setRect(r); setReady(true); }
            else if (tries++ < 20) setTimeout(poll, 100);
            else { setRect(null); setReady(true); } // give up – fallback centre card
        };
        setTimeout(poll, 150);

        return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    }, [step, visible, navigate]);

    // ── Live-track element position (handles scroll/resize) ─────────────────
    useEffect(() => {
        if (!visible || !ready) return;
        const track = () => {
            const r = getRect(STEPS[step].target);
            if (r) setRect(r);
            rafRef.current = requestAnimationFrame(track);
        };
        rafRef.current = requestAnimationFrame(track);
        return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    }, [step, visible, ready]);

    const close = useCallback(() => {
        localStorage.setItem(cacheKey, 'true');
        setVisible(false);
        onClose?.();
    }, [cacheKey, onClose]);

    const next = useCallback(() => {
        if (step < STEPS.length - 1) setStep(s => s + 1);
        else {
            localStorage.setItem(cacheKey, 'true');
            setVisible(false);
            navigate(homeRoute);
            onClose?.();
        }
    }, [step, STEPS.length, cacheKey, homeRoute, navigate, onClose]);

    const prev = useCallback(() => { if (step > 0) setStep(s => s - 1); }, [step]);

    if (!visible) return null;

    const current = STEPS[step];
    const hasTarget = ready && rect !== null;

    // ── Spotlight geometry ──────────────────────────────────────────────────
    const spotX = hasTarget ? rect!.left - PAD : 0;
    const spotY = hasTarget ? rect!.top - PAD : 0;
    const spotW = hasTarget ? rect!.width + PAD * 2 : 0;
    const spotH = hasTarget ? rect!.height + PAD * 2 : 0;
    const spotR = spotY + spotH;
    const spotRR = spotX + spotW;

    // ── Tooltip position ────────────────────────────────────────────────────
    const TOOLTIP_W = 320;
    let tooltipStyle: React.CSSProperties = {};
    const side = current.tooltipSide;

    if (hasTarget && side !== 'center') {
        if (side === 'right') {
            tooltipStyle = { position: 'fixed', left: spotRR + 16, top: spotY - 8, width: TOOLTIP_W };
        } else if (side === 'left') {
            tooltipStyle = { position: 'fixed', left: spotX - TOOLTIP_W - 16, top: spotY - 8, width: TOOLTIP_W };
        } else if (side === 'bottom') {
            tooltipStyle = { position: 'fixed', left: spotX, top: spotR + 16, width: TOOLTIP_W };
        }
    }
    const isCentred = side === 'center' || !hasTarget;

    // ── Render ──────────────────────────────────────────────────────────────
    return createPortal(
        <div className="fixed inset-0 z-[500] pointer-events-none select-none">
            {/* Overlay with cutout */}
            {hasTarget ? (
                <>
                    {/* Top band */}
                    <div
                        className="absolute top-0 left-0 right-0 bg-black/75 backdrop-blur-[2px] pointer-events-auto"
                        style={{ height: spotY }}
                        onClick={next}
                    />
                    {/* Left band */}
                    <div
                        className="absolute bg-black/75 backdrop-blur-[2px] pointer-events-auto"
                        style={{ top: spotY, left: 0, width: spotX, height: spotH }}
                        onClick={next}
                    />
                    {/* Right band */}
                    <div
                        className="absolute bg-black/75 backdrop-blur-[2px] pointer-events-auto"
                        style={{ top: spotY, left: spotRR, right: 0, height: spotH }}
                        onClick={next}
                    />
                    {/* Bottom band */}
                    <div
                        className="absolute left-0 right-0 bg-black/75 backdrop-blur-[2px] pointer-events-auto"
                        style={{ top: spotR, bottom: 0 }}
                        onClick={next}
                    />
                    {/* Pulsing ring around target */}
                    <div
                        className="absolute rounded-2xl pointer-events-none animate-pulse"
                        style={{
                            top: spotY,
                            left: spotX,
                            width: spotW,
                            height: spotH,
                            boxShadow: '0 0 0 2px rgba(229,9,20,0.8), 0 0 30px rgba(229,9,20,0.4), 0 0 0 4000px rgba(0,0,0,0)',
                            border: '2px solid rgba(229,9,20,0.9)',
                        }}
                    />
                    {/* Tap-to-advance hint */}
                    <div
                        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[9px] font-black text-white/40 uppercase tracking-widest pointer-events-none"
                    >
                        tap anywhere to advance →
                    </div>
                </>
            ) : (
                // Full dark overlay for centre cards
                <div
                    className="absolute inset-0 bg-black/80 backdrop-blur-md pointer-events-auto"
                    onClick={next}
                />
            )}

            {/* ── Tooltip card ───────────────────────────────────────────── */}
            {isCentred ? (
                // Centred modal card
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto animate-in zoom-in-90 fade-in duration-300"
                    style={{ width: 360, zIndex: 1 }}
                    onClick={e => e.stopPropagation()}
                >
                    <TooltipCard
                        step={current} stepIdx={step} total={STEPS.length}
                        side={null} onNext={next} onPrev={prev} onSkip={close}
                    />
                </div>
            ) : (
                <div
                    className="pointer-events-auto animate-in fade-in slide-in-from-left-2 duration-300"
                    style={{ ...tooltipStyle, zIndex: 1 }}
                    onClick={e => e.stopPropagation()}
                >
                    <div className="relative">
                        {side === 'right' && <Arrow side="left" />}
                        {side === 'left' && <Arrow side="right" />}
                        {side === 'bottom' && <Arrow side="bottom" />}
                        <TooltipCard
                            step={current} stepIdx={step} total={STEPS.length}
                            side={side} onNext={next} onPrev={prev} onSkip={close}
                        />
                    </div>
                </div>
            )}
        </div>,
        document.body
    );
}

// ── Tooltip card sub-component ────────────────────────────────────────────────
interface TCProps {
    step: TourStep;
    stepIdx: number;
    total: number;
    side: string | null;
    onNext: () => void;
    onPrev: () => void;
    onSkip: () => void;
}

function TooltipCard({ step, stepIdx, total, onNext, onPrev, onSkip }: TCProps) {
    const isLast = stepIdx === total - 1;

    return (
        <div className="bg-[#111] border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
            {/* Progress strip */}
            <div className="flex h-0.5">
                {Array.from({ length: total }).map((_, i) => (
                    <div
                        key={i}
                        className={`flex-1 transition-all duration-500 ${i <= stepIdx ? 'bg-netflix-red' : 'bg-white/5'}`}
                    />
                ))}
            </div>

            <div className="p-6 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                    <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${step.color} flex-shrink-0`}>
                        {step.icon}
                    </div>
                    <button
                        onClick={onSkip}
                        className="p-1.5 text-slate-600 hover:text-white transition-colors rounded-lg hover:bg-white/5 flex-shrink-0"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Text */}
                <div>
                    <h3 className="text-base font-black text-white tracking-tight leading-tight mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-xs font-medium leading-relaxed">{step.body}</p>
                </div>

                {/* Dot nav */}
                <div className="flex items-center gap-1.5 justify-center">
                    {Array.from({ length: total }).map((_, i) => (
                        <div
                            key={i}
                            className={`rounded-full transition-all duration-300 ${i === stepIdx ? 'w-5 h-1.5 bg-netflix-red' : 'w-1.5 h-1.5 bg-white/10'
                                }`}
                        />
                    ))}
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-2">
                    {stepIdx > 0 && (
                        <button
                            onClick={onPrev}
                            className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:text-white transition-all hover:bg-white/10"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                    )}
                    <button
                        onClick={onNext}
                        className="flex-1 flex items-center justify-center gap-2 py-3 bg-netflix-red text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-600 active:scale-95 transition-all shadow-lg shadow-netflix-red/30"
                    >
                        {step.action ?? (isLast ? '🎉 Start Learning' : 'Next')}
                        {!step.action && !isLast && <ChevronRight className="w-4 h-4" />}
                    </button>
                </div>

                <div className="text-center">
                    <button onClick={onSkip} className="text-[9px] font-black text-slate-700 hover:text-slate-400 uppercase tracking-widest transition-colors">
                        Skip Tour
                    </button>
                </div>
            </div>
        </div>
    );
}
