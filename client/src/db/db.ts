import Dexie, { type Table } from 'dexie';

export interface Task {
    id?: number;
    title: string;
    status: 'todo' | 'in-progress' | 'done';
    priority: 'low' | 'medium' | 'high';
    dueDate?: Date;
    subjectId?: number;
    createdAt: Date;
}

export interface Subject {
    id?: number;
    name: string;
    color: string;
    syllabus?: string; // JSON string or simple text for now
}

export interface Note {
    id?: number;
    title: string;
    content: string;
    type: 'quick' | 'subject' | 'journal';
    tags: string[];
    subjectId?: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface Habit {
    id?: number;
    name: string;
    streak: number;
    history: string[]; // ISO date strings
}

export interface DailyLog {
    id?: number;
    date: string; // ISO date string YYYY-MM-DD
    mood: number; // 1-5
    energy: number; // 1-5
    reflection: string;
}

export interface Flashcard {
    id?: number;
    subjectId: number;
    question: string;
    answer: string;
    box: number; // 0-5
    nextReviewDate: Date;
}

export interface QuizResult {
    id?: number;
    subjectId: number;
    score: number;
    total: number;
    createdAt: Date;
}

export interface ActivityLog {
    id?: number;
    date: string;
    type: 'study' | 'quiz' | 'task';
    count: number;
}

export interface Transaction {
    id?: number;
    type: 'income' | 'expense';
    category: string;
    amount: number;
    date: string; // YYYY-MM-DD
    note?: string;
}

export class DawdaDB extends Dexie {
    tasks!: Table<Task>;
    subjects!: Table<Subject>;
    notes!: Table<Note>;
    habits!: Table<Habit>;
    dailyLogs!: Table<DailyLog>;
    flashcards!: Table<Flashcard>;
    quizResults!: Table<QuizResult>;
    activityLogs!: Table<ActivityLog>;
    transactions!: Table<Transaction>;

    constructor() {
        super('DawdaDB');
        this.version(2).stores({
            tasks: '++id, status, priority, dueDate, subjectId',
            subjects: '++id, name',
            notes: '++id, type, *tags, subjectId, createdAt',
            habits: '++id, name',
            dailyLogs: '++id, date',
            flashcards: '++id, subjectId, box, nextReviewDate',
            quizResults: '++id, subjectId, createdAt',
            activityLogs: '++id, date, type'
        });

        this.version(3).stores({
            transactions: '++id, type, category, date'
        });
    }
}

export const db = new DawdaDB();
