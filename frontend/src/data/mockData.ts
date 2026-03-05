// ─────────────────────────────────────────────────────────────────────────────
//  EduGap AI — Central Mock Data Store  (MVP Level)
//  All pages pull from here so data is consistent across Admin → Teacher → Student.
// ─────────────────────────────────────────────────────────────────────────────

// ── School ────────────────────────────────────────────────────────────────────
export const SCHOOL = {
    name: 'Lincoln High School',
    location: 'Ho Municipal, Volta Region, Ghana',
    code: 'LHS-GH-2026',
    region: 'Volta Region',
    domain: 'lincoln.edugap.gh',
    teacherCount: 28,
    studentCount: 1240,
    classCount: 34,
    term: '2026 Michaelmas Term',
    gapThreshold: 60,
    grading: 'WAEC / BECE Standard',
    avgMastery: 67,
    atRiskCount: 2,
};

// ── Teachers ──────────────────────────────────────────────────────────────────
export interface Teacher {
    id: number; name: string; email: string; subject: string;
    department: string; subjects: string[]; classIds: number[];
    status: string; avgMastery: number; initials: string;
    bio: string; phone: string; qualifications: string[];
}

export const TEACHERS: Teacher[] = [
    {
        id: 1, name: 'Ms. Abena Mensah', email: 'a.mensah@lincolnhigh.edu',
        subject: 'Integrated Science', department: 'Science & Technology',
        subjects: ['Integrated Science'], classIds: [1, 2],
        status: 'Active', avgMastery: 74, initials: 'AM',
        bio: 'Passionate Science educator with 8 years of JHS/SHS experience across Volta Region.',
        phone: '+233 54 123 0001', qualifications: ['BSc Science Education – UEW', 'MEd Curriculum Studies – UG'],
    },
    {
        id: 2, name: 'Mr. Kwesi Boateng', email: 'k.boateng@lincolnhigh.edu',
        subject: 'Core Mathematics', department: 'Mathematics',
        subjects: ['Core Mathematics', 'Elective Mathematics'], classIds: [3],
        status: 'Active', avgMastery: 61, initials: 'KB',
        bio: 'WAEC Mathematics specialist. Dedicated to closing numeracy gaps using AI-assisted remediation.',
        phone: '+233 24 123 0002', qualifications: ['BSc Mathematics – KNUST', 'PGDip Education – UCC'],
    },
    {
        id: 3, name: 'Mrs. Gifty Darko', email: 'g.darko@lincolnhigh.edu',
        subject: 'English Language', department: 'Languages',
        subjects: ['English Language', 'Literature'], classIds: [4],
        status: 'Active', avgMastery: 78, initials: 'GD',
        bio: 'English Language expert focused on comprehension, essay writing, and literature analysis.',
        phone: '+233 20 123 0003', qualifications: ['BA English – UG', 'MEd Language & Literacy – UCC'],
    },
];

// ── Students ──────────────────────────────────────────────────────────────────
export interface Student {
    id: number; name: string; email: string; phone: string;
    studentId: string; classIds: number[]; avgScore: number;
    attendance: number; riskLevel: 'Low' | 'Medium' | 'High';
    riskScore: number; gaps: string[]; recentScores: number[];
    level: number; xp: number; streak: number; badges: string[];
    region: string; initials: string;
}

export const STUDENTS: Student[] = [
    {
        id: 1, name: 'Osmond Kwame', email: 'osmond.kwame@edu.gh', phone: '+233 55 123 4567',
        studentId: 'EG-2026-0894', classIds: [1, 3, 4], avgScore: 84, attendance: 94,
        riskLevel: 'Low', riskScore: 18, gaps: ['Respiration', 'Osmosis'],
        recentScores: [78, 82, 90, 85, 88], level: 12, xp: 1240, streak: 7,
        badges: ['Science Badge I', 'Numeracy Expert', '7-Day Streak'],
        region: 'Volta Region', initials: 'OK',
    },
    {
        id: 2, name: 'Kwabena Appiah', email: 'kwabena.a@student.edu', phone: '+233 24 123 4567',
        studentId: 'EG-2026-0421', classIds: [1, 3], avgScore: 45, attendance: 88,
        riskLevel: 'High', riskScore: 85, gaps: ['Respiration', 'Osmosis', 'Cell Division', 'Algebra'],
        recentScores: [40, 52, 38, 45, 50], level: 7, xp: 620, streak: 1,
        badges: ['First Quiz'],
        region: 'Volta Region', initials: 'KA',
    },
    {
        id: 3, name: 'Ama Osei', email: 'ama.osei@student.edu', phone: '+233 20 987 6543',
        studentId: 'EG-2026-0315', classIds: [1, 3, 4], avgScore: 92, attendance: 96,
        riskLevel: 'Low', riskScore: 12, gaps: ['Thermodynamics'],
        recentScores: [85, 90, 92, 88, 94], level: 14, xp: 2100, streak: 14,
        badges: ['Science Badge I', 'Numeracy Expert', 'Top Performer', '14-Day Streak', 'Class Leader'],
        region: 'Volta Region', initials: 'AO',
    },
    {
        id: 4, name: 'Samuel Boateng', email: 'samuel.b@student.edu', phone: '+233 27 456 7890',
        studentId: 'EG-2026-0502', classIds: [1, 3], avgScore: 61, attendance: 91,
        riskLevel: 'Medium', riskScore: 52, gaps: ['Algebra', 'Cell Division', 'Number Theory'],
        recentScores: [55, 68, 60, 65, 58], level: 9, xp: 780, streak: 3,
        badges: ['First Quiz', '3-Day Streak'],
        region: 'Volta Region', initials: 'SB',
    },
    {
        id: 5, name: 'Efua Asante', email: 'efua.a@student.edu', phone: '+233 26 321 0987',
        studentId: 'EG-2026-0611', classIds: [1, 3, 4], avgScore: 76, attendance: 93,
        riskLevel: 'Low', riskScore: 24, gaps: ['Number Theory'],
        recentScores: [70, 78, 80, 74, 76], level: 10, xp: 960, streak: 5,
        badges: ['Science Badge I', '5-Day Streak'],
        region: 'Volta Region', initials: 'EA',
    },
    {
        id: 6, name: 'Yaw Mensah', email: 'yaw.m@student.edu', phone: '+233 54 678 1234',
        studentId: 'EG-2026-0733', classIds: [1, 3], avgScore: 52, attendance: 85,
        riskLevel: 'High', riskScore: 78, gaps: ['Respiration', 'Algebra', 'Matter Cycles'],
        recentScores: [48, 55, 50, 52, 46], level: 8, xp: 510, streak: 0,
        badges: ['First Quiz'],
        region: 'Volta Region', initials: 'YM',
    },
];

// ── Classes ───────────────────────────────────────────────────────────────────
export const CLASSES = [
    {
        id: 1, name: 'Form 3A', subject: 'Integrated Science',
        teacherId: 1, code: 'SC3A01', studentIds: [1, 2, 3, 4, 5, 6],
        avgMastery: 67, assignmentCount: 6,
        schedule: 'Mon & Wed 8:00–9:00am',
        room: 'Lab 2A',
    },
    {
        id: 2, name: 'Form 2B', subject: 'Integrated Science',
        teacherId: 1, code: 'SC2B02', studentIds: [2, 4, 6],
        avgMastery: 55, assignmentCount: 4,
        schedule: 'Tue & Thu 10:00–11:00am',
        room: 'Lab 1B',
    },
    {
        id: 3, name: 'Form 3 Maths', subject: 'Core Mathematics',
        teacherId: 2, code: 'MT3B02', studentIds: [1, 2, 3, 4, 5, 6],
        avgMastery: 61, assignmentCount: 5,
        schedule: 'Mon, Wed & Fri 9:00–10:00am',
        room: 'Room 12',
    },
    {
        id: 4, name: 'Form 3 English', subject: 'English Language',
        teacherId: 3, code: 'EN3A03', studentIds: [1, 3, 5],
        avgMastery: 74, assignmentCount: 4,
        schedule: 'Tue & Thu 8:00–9:30am',
        room: 'Room 5',
    },
];

// ── Assignments ───────────────────────────────────────────────────────────────
export const ASSIGNMENTS = [
    {
        id: 1, classId: 1, teacherId: 1,
        title: 'Mid-Term Science Quiz',
        subject: 'Integrated Science', topic: 'Human Body Systems', subtopic: 'Respiration',
        dueDate: '2026-03-07T23:59:00', status: 'pending' as const,
        questions: 20, timeLimit: '30 mins', severity: 'High' as const, type: 'official' as const,
    },
    {
        id: 2, classId: 3, teacherId: 2,
        title: 'Algebraic Expressions Test',
        subject: 'Core Mathematics', topic: 'Algebra', subtopic: 'Linear Equations',
        dueDate: '2026-03-09T17:00:00', status: 'pending' as const,
        questions: 15, timeLimit: '20 mins', severity: 'Normal' as const, type: 'official' as const,
    },
    {
        id: 3, classId: 4, teacherId: 3,
        title: 'Grammar & Structure Test',
        subject: 'English Language', topic: 'Conjunctions', subtopic: 'English Structure',
        dueDate: '2026-03-01T23:59:00', status: 'completed' as const,
        questions: 25, timeLimit: '40 mins', severity: 'Normal' as const, type: 'official' as const,
    },
    {
        id: 4, classId: 1, teacherId: 1,
        title: 'Photosynthesis Deep Dive',
        subject: 'Integrated Science', topic: 'Plant Nutrition', subtopic: 'Photosynthesis',
        dueDate: '2026-02-28T23:59:00', status: 'overdue' as const,
        questions: 10, timeLimit: '15 mins', severity: 'High' as const, type: 'official' as const,
    },
    {
        id: 5, classId: 3, teacherId: 2,
        title: 'Number Theory Quiz',
        subject: 'Core Mathematics', topic: 'Number System', subtopic: 'Number Theory',
        dueDate: '2026-03-10T17:00:00', status: 'pending' as const,
        questions: 12, timeLimit: '18 mins', severity: 'Normal' as const, type: 'official' as const,
    },
    {
        id: 6, classId: 1, teacherId: 1,
        title: 'Cell Biology End-of-Unit Test',
        subject: 'Integrated Science', topic: 'Cell Biology', subtopic: 'Cell Organelles',
        dueDate: '2026-03-12T23:59:00', status: 'pending' as const,
        questions: 30, timeLimit: '45 mins', severity: 'High' as const, type: 'official' as const,
    },
];

// ── Learning Gaps ─────────────────────────────────────────────────────────────
export const LEARNING_GAPS = [
    { studentId: 1, subtopic: 'Respiration', subject: 'Integrated Science', mastery: 38, severity: 'Medium' as const },
    { studentId: 1, subtopic: 'Osmosis', subject: 'Integrated Science', mastery: 41, severity: 'Medium' as const },
    { studentId: 2, subtopic: 'Respiration', subject: 'Integrated Science', mastery: 22, severity: 'High' as const },
    { studentId: 2, subtopic: 'Osmosis', subject: 'Integrated Science', mastery: 18, severity: 'High' as const },
    { studentId: 2, subtopic: 'Cell Division', subject: 'Integrated Science', mastery: 30, severity: 'High' as const },
    { studentId: 2, subtopic: 'Algebra', subject: 'Core Mathematics', mastery: 28, severity: 'High' as const },
    { studentId: 3, subtopic: 'Thermodynamics', subject: 'Integrated Science', mastery: 45, severity: 'Medium' as const },
    { studentId: 4, subtopic: 'Algebra', subject: 'Core Mathematics', mastery: 35, severity: 'Medium' as const },
    { studentId: 4, subtopic: 'Cell Division', subject: 'Integrated Science', mastery: 28, severity: 'High' as const },
    { studentId: 4, subtopic: 'Number Theory', subject: 'Core Mathematics', mastery: 42, severity: 'Medium' as const },
    { studentId: 5, subtopic: 'Number Theory', subject: 'Core Mathematics', mastery: 48, severity: 'Medium' as const },
    { studentId: 6, subtopic: 'Respiration', subject: 'Integrated Science', mastery: 20, severity: 'High' as const },
    { studentId: 6, subtopic: 'Algebra', subject: 'Core Mathematics', mastery: 25, severity: 'High' as const },
    { studentId: 6, subtopic: 'Matter Cycles', subject: 'Integrated Science', mastery: 32, severity: 'Medium' as const },
];

// ── Class-wide Gap Summary (teacher views) ────────────────────────────────────
export const CLASS_GAP_SUMMARY = [
    { subtopic: 'Respiration', subject: 'Integrated Science', affectedStudentIds: [1, 2, 6], classId: 1 },
    { subtopic: 'Cell Organelles', subject: 'Integrated Science', affectedStudentIds: [2, 4], classId: 1 },
    { subtopic: 'Osmosis', subject: 'Integrated Science', affectedStudentIds: [1, 2], classId: 1 },
    { subtopic: 'Matter Cycles', subject: 'Integrated Science', affectedStudentIds: [6], classId: 1 },
    { subtopic: 'Algebra', subject: 'Core Mathematics', affectedStudentIds: [2, 4, 6], classId: 3 },
    { subtopic: 'Number Theory', subject: 'Core Mathematics', affectedStudentIds: [2, 4, 5, 6], classId: 3 },
    { subtopic: 'Cell Division', subject: 'Integrated Science', affectedStudentIds: [2, 4], classId: 1 },
];

// ── Faculty Directives (teacher → student content per class) ──────────────────
export const FACULTY_DIRECTIVES = [
    {
        id: 1, classId: 1, teacherId: 1,
        category: 'Learning Resource',
        title: 'Respiration — Annotated Slides',
        description: 'Complete slideshow on aerobic and anaerobic respiration with diagrams.',
        fileType: 'PDF', fileSize: '2.4 MB', uploadedAt: '2026-03-03',
        downloads: 18, pinned: true,
    },
    {
        id: 2, classId: 1, teacherId: 1,
        category: 'Video',
        title: 'Cell Biology Masterclass — Part 1',
        description: 'Recorded video lecture on cell organelles and their functions.',
        fileType: 'Video', fileSize: '148 MB', uploadedAt: '2026-03-01',
        downloads: 22, pinned: true,
    },
    {
        id: 3, classId: 1, teacherId: 1,
        category: 'Practice Quiz',
        title: 'Osmosis & Diffusion Practice Set',
        description: '20 AI-generated questions targeting the most common gap areas.',
        fileType: 'Quiz', fileSize: null, uploadedAt: '2026-03-02',
        downloads: 14, pinned: false,
    },
    {
        id: 4, classId: 1, teacherId: 1,
        category: 'Assignment Brief',
        title: 'Mid-Term Preparation Guide',
        description: 'Key topics, marking scheme overview, and recommended practice order.',
        fileType: 'PDF', fileSize: '840 KB', uploadedAt: '2026-02-28',
        downloads: 26, pinned: false,
    },
    {
        id: 5, classId: 3, teacherId: 2,
        category: 'Learning Resource',
        title: 'Algebra — Step-by-Step Notes',
        description: 'Structured notes on solving linear equations and simplifying expressions.',
        fileType: 'PDF', fileSize: '1.2 MB', uploadedAt: '2026-03-01',
        downloads: 19, pinned: true,
    },
    {
        id: 6, classId: 3, teacherId: 2,
        category: 'Video',
        title: 'Number Theory & Sets — Video Walkthrough',
        description: 'Visual walkthrough of sets, subsets, and number classifications.',
        fileType: 'Video', fileSize: '95 MB', uploadedAt: '2026-02-27',
        downloads: 15, pinned: false,
    },
    {
        id: 7, classId: 4, teacherId: 3,
        category: 'Learning Resource',
        title: 'Essay Writing Framework — PEEL Method',
        description: 'Structured framework for writing high-scoring essays in BECE.',
        fileType: 'PDF', fileSize: '560 KB', uploadedAt: '2026-03-02',
        downloads: 11, pinned: true,
    },
];

// ── Personal Library Items (student-generated) ────────────────────────────────
export const PERSONAL_LIBRARY = [
    {
        id: 1, studentId: 1, category: 'Note',
        title: 'Respiration — My Summary Notes',
        description: 'Hand-typed summary of aerobic vs anaerobic respiration from class.',
        createdAt: '2026-03-03', size: '12 KB', tags: ['Science', 'Respiration', 'Gap'],
        gapLinked: 'Respiration',
    },
    {
        id: 2, studentId: 1, category: 'Flashcard',
        title: 'Cell Organelle Flashcards (20 cards)',
        description: 'AI-generated flashcards for every major cell organelle and function.',
        createdAt: '2026-03-02', size: '8 KB', tags: ['Science', 'Cell Biology'],
        gapLinked: null,
    },
    {
        id: 3, studentId: 1, category: 'Slide',
        title: 'Algebra Basics — Slide Deck',
        description: 'Personal slide presentation created from teacher notes.',
        createdAt: '2026-03-01', size: '1.8 MB', tags: ['Maths', 'Algebra', 'Gap'],
        gapLinked: 'Algebra',
    },
    {
        id: 4, studentId: 1, category: 'Question Set',
        title: 'Osmosis Practice Questions (AI Generated)',
        description: '15 AI-generated questions on osmosis for exam preparation.',
        createdAt: '2026-02-28', size: '6 KB', tags: ['Science', 'Osmosis', 'Gap'],
        gapLinked: 'Osmosis',
    },
    {
        id: 5, studentId: 1, category: 'Note',
        title: 'English Essay — Grammar Corrections',
        description: 'Personal notes from essay feedback by Mrs. Darko.',
        createdAt: '2026-02-27', size: '4 KB', tags: ['English', 'Grammar'],
        gapLinked: null,
    },
    {
        id: 6, studentId: 1, category: 'Video',
        title: 'Photosynthesis — Saved Class Recording',
        description: 'Recorded class session on photosynthesis from 26 Feb.',
        createdAt: '2026-02-26', size: '88 MB', tags: ['Science', 'Photosynthesis'],
        gapLinked: null,
    },
];

// ── Quiz History (student 1 — Osmond) ─────────────────────────────────────────
export const QUIZ_HISTORY = [
    {
        id: 1, studentId: 1, classId: 1, teacherId: 1, type: 'official' as const,
        title: 'Mid-Term Assessment — Cell Biology',
        subject: 'Integrated Science', facilitator: 'Ms. Abena Mensah',
        score: 14, total: 20, date: 'Mar 4, 2026', duration: '22 min',
        retakeAllowed: false, reviewed: false,
        wrongTopics: ['Cell Membrane', 'Osmosis'],
        xpEarned: 420, grade: 'C+',
    },
    {
        id: 2, studentId: 1, classId: 3, teacherId: 2, type: 'official' as const,
        title: 'End-of-Unit Test — Ecosystems',
        subject: 'Integrated Science', facilitator: 'Ms. Abena Mensah',
        score: 18, total: 20, date: 'Feb 28, 2026', duration: '25 min',
        retakeAllowed: true, reviewed: true,
        wrongTopics: [],
        xpEarned: 540, grade: 'A',
    },
    {
        id: 3, studentId: 1, type: 'practice' as const,
        title: 'Matter & States of Matter Practice',
        subject: 'Integrated Science',
        score: 8, total: 10, date: 'Mar 3, 2026', duration: '11 min',
        retakeAllowed: true, reviewed: false,
        wrongTopics: ['Matter Changes'],
        xpEarned: 80, grade: null,
    },
    {
        id: 4, studentId: 1, type: 'practice' as const,
        title: 'Core Maths — Algebra Basics',
        subject: 'Core Mathematics',
        score: 6, total: 10, date: 'Mar 2, 2026', duration: '14 min',
        retakeAllowed: true, reviewed: true,
        wrongTopics: ['Linear Equations'],
        xpEarned: 60, grade: null,
    },
    {
        id: 5, studentId: 1, type: 'practice' as const,
        title: 'Chemical Symbols — Flashcard Quiz',
        subject: 'Integrated Science',
        score: 9, total: 10, date: 'Feb 26, 2026', duration: '8 min',
        retakeAllowed: true, reviewed: false,
        wrongTopics: [],
        xpEarned: 90, grade: null,
    },
];

// ── Leaderboard ───────────────────────────────────────────────────────────────
export const LEADERBOARD = [
    { rank: 1, studentId: 3, name: 'Ama Osei', pseudonym: 'Star Learner', xp: 2100, shield: 'GOLD', self: false, weekly: 280, subjects: ['Science', 'Maths', 'English'] },
    { rank: 2, studentId: 5, name: 'Efua Asante', pseudonym: 'Silent Scholar', xp: 960, shield: 'SILVER', self: false, weekly: 210, subjects: ['Science', 'Maths', 'English'] },
    { rank: 3, studentId: 4, name: 'Samuel Boateng', pseudonym: 'Deep Thinker', xp: 780, shield: 'BRONZE', self: false, weekly: 155, subjects: ['Science', 'Maths'] },
    { rank: 4, studentId: 1, name: 'Osmond Kwame', pseudonym: 'YOU', xp: 1240, shield: 'ELITE', self: true, weekly: 180, subjects: ['Science', 'Maths', 'English'] },
    { rank: 5, studentId: 2, name: 'Kwabena Appiah', pseudonym: 'Rising Phoenix', xp: 620, shield: 'RISING', self: false, weekly: 90, subjects: ['Science', 'Maths'] },
    { rank: 6, studentId: 6, name: 'Yaw Mensah', pseudonym: 'Hard Worker', xp: 510, shield: 'RISING', self: false, weekly: 60, subjects: ['Science', 'Maths'] },
];

// ── School Reports Data (Admin) ───────────────────────────────────────────────
export const SCHOOL_REPORTS = {
    termAvgMastery: 67,
    totalQuizzesTaken: 1842,
    activeStudents: 1240,
    gapsClosed: 387,
    atRiskStudents: 2,
    teacherEngagement: 94,
    monthlyProgress: [52, 55, 58, 62, 64, 60, 67, 70, 68, 72, 75, 67],
    subjectBreakdown: [
        { subject: 'Integrated Science', avgMastery: 67, classes: 2, students: 6, gaps: 7 },
        { subject: 'Core Mathematics', avgMastery: 61, classes: 2, students: 6, gaps: 6 },
        { subject: 'English Language', avgMastery: 74, classes: 1, students: 3, gaps: 0 },
    ],
    topPerformingClass: 'Form 3 English (74% avg)',
    lowestPerformingClass: 'Form 2B Science (55% avg)',
};

// ── Mastery Map — National Curriculum Subtopics ───────────────────────────────
export const NATIONAL_CURRICULUM_SUBTOPICS: Record<string, { name: string; score: number; status: 'Mastered' | 'Developing' | 'Gap' | 'Critical' }[]> = {
    'Science': [
        { name: 'Cell Biology', score: 92, status: 'Mastered' },
        { name: 'Respiration', score: 38, status: 'Critical' },
        { name: 'Photosynthesis', score: 68, status: 'Developing' },
        { name: 'Osmosis', score: 41, status: 'Gap' },
        { name: 'Genetics', score: 35, status: 'Critical' },
        { name: 'Ecosystems', score: 82, status: 'Mastered' },
        { name: 'Forces & Motion', score: 71, status: 'Developing' },
        { name: 'Matter Cycles', score: 32, status: 'Critical' },
    ],
    'Mathematics': [
        { name: 'Algebra', score: 35, status: 'Critical' },
        { name: 'Geometry', score: 62, status: 'Developing' },
        { name: 'Trigonometry', score: 15, status: 'Critical' },
        { name: 'Statistics', score: 72, status: 'Developing' },
        { name: 'Sets & Logic', score: 81, status: 'Mastered' },
        { name: 'Number Theory', score: 48, status: 'Gap' },
    ],
    'English': [
        { name: 'Grammar', score: 92, status: 'Mastered' },
        { name: 'Comprehension', score: 88, status: 'Mastered' },
        { name: 'Essay Writing', score: 62, status: 'Developing' },
        { name: 'Literature', score: 75, status: 'Developing' },
        { name: 'Oral Skills', score: 84, status: 'Mastered' },
    ],
    'Social Studies': [
        { name: 'Ghana History', score: 78, status: 'Developing' },
        { name: 'Civic Education', score: 50, status: 'Gap' },
        { name: 'Geography', score: 65, status: 'Developing' },
        { name: 'Gov & Politics', score: 45, status: 'Gap' },
    ],
};

// School Curriculum (teacher-assigned work)
export const SCHOOL_CURRICULUM_SUBTOPICS: Record<string, { name: string; score: number; status: 'Mastered' | 'Developing' | 'Gap' | 'Critical'; assignedBy: string; dueDate?: string }[]> = {
    'Science': [
        { name: 'Cell Organelles', score: 76, status: 'Developing', assignedBy: 'Ms. Mensah', dueDate: 'Mar 12' },
        { name: 'Respiration', score: 38, status: 'Critical', assignedBy: 'Ms. Mensah', dueDate: 'Mar 7' },
        { name: 'Osmosis', score: 41, status: 'Gap', assignedBy: 'Ms. Mensah', dueDate: 'Mar 9' },
        { name: 'Photosynthesis', score: 68, status: 'Developing', assignedBy: 'Ms. Mensah' },
        { name: 'Matter Cycles', score: 32, status: 'Critical', assignedBy: 'Ms. Mensah' },
    ],
    'Mathematics': [
        { name: 'Algebra', score: 35, status: 'Critical', assignedBy: 'Mr. Boateng', dueDate: 'Mar 9' },
        { name: 'Number Theory', score: 48, status: 'Gap', assignedBy: 'Mr. Boateng', dueDate: 'Mar 10' },
        { name: 'Geometry', score: 62, status: 'Developing', assignedBy: 'Mr. Boateng' },
    ],
    'English': [
        { name: 'Essay Writing', score: 62, status: 'Developing', assignedBy: 'Mrs. Darko' },
        { name: 'Grammar', score: 92, status: 'Mastered', assignedBy: 'Mrs. Darko' },
    ],
    'Social Studies': [],
};

// Personal Space (self-created content mastery)
export const PERSONAL_SPACE_SUBTOPICS: Record<string, { name: string; score: number; status: 'Mastered' | 'Developing' | 'Gap' | 'Critical'; source: string }[]> = {
    'Science': [
        { name: 'Respiration Summary', score: 52, status: 'Developing', source: 'Note — Personal' },
        { name: 'Cell Organelle Flashcards', score: 88, status: 'Mastered', source: 'Flashcard — AI' },
        { name: 'Osmosis Practice Questions', score: 60, status: 'Developing', source: 'Question Set — AI' },
        { name: 'Photosynthesis Recording', score: 74, status: 'Developing', source: 'Video — Saved Class' },
    ],
    'Mathematics': [
        { name: 'Algebra Slide Deck', score: 42, status: 'Gap', source: 'Slide — Personal' },
    ],
    'English': [
        { name: 'Grammar Correction Notes', score: 82, status: 'Mastered', source: 'Note — Personal' },
    ],
    'Social Studies': [],
};

// ── Helpers ───────────────────────────────────────────────────────────────────
export const getStudentById = (id: number) => STUDENTS.find(s => s.id === id);
export const getTeacherById = (id: number) => TEACHERS.find(t => t.id === id);
export const getClassById = (id: number) => CLASSES.find(c => c.id === id);
export const getClassStudents = (classId: number) => {
    const cls = getClassById(classId);
    return cls ? STUDENTS.filter(s => cls.studentIds.includes(s.id)) : [];
};
export const getStudentAssignments = (studentId: number) => {
    const student = getStudentById(studentId);
    if (!student) return [];
    return ASSIGNMENTS.filter(a => student.classIds.includes(a.classId));
};
export const getStudentGaps = (studentId: number) => LEARNING_GAPS.filter(g => g.studentId === studentId);
export const getClassGaps = (classId: number) => CLASS_GAP_SUMMARY.filter(g => g.classId === classId);
export const getTeacherClasses = (teacherId: number) => CLASSES.filter(c => c.teacherId === teacherId);
export const getClassDirectives = (classId: number) => FACULTY_DIRECTIVES.filter(d => d.classId === classId);
export const getStudentLibrary = (studentId: number) => PERSONAL_LIBRARY.filter(l => l.studentId === studentId);
export const getStudentQuizHistory = (studentId: number) => QUIZ_HISTORY.filter(q => q.studentId === studentId);

// Currently logged-in student (Osmond Kwame)
export const CURRENT_STUDENT_ID = 1;
// Currently logged-in teacher (Ms. Abena Mensah)
export const CURRENT_TEACHER_ID = 1;
