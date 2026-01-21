import React, { useState } from 'react';
import { db } from '../../db/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { Plus } from 'lucide-react';

export function AddFlashcardForm() {
    const [isOpen, setIsOpen] = useState(false);
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [subjectId, setSubjectId] = useState<number | ''>('');

    const subjects = useLiveQuery(() => db.subjects.toArray());

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!question.trim() || !answer.trim() || !subjectId) return;

        await db.flashcards.add({
            subjectId: Number(subjectId),
            question: question.trim(),
            answer: answer.trim(),
            box: 0,
            nextReviewDate: new Date()
        });

        setQuestion('');
        setAnswer('');
        // Keep subject selected for rapid entry
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-full py-2 bg-secondary/50 text-secondary-foreground rounded-lg border border-dashed border-secondary hover:bg-secondary transition-colors text-sm font-medium flex items-center justify-center gap-2"
            >
                <Plus size={16} /> Add Flashcard
            </button>
        );
    }

    return (
        <div className="p-4 rounded-lg border bg-card shadow-sm space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="font-semibold text-sm">New Flashcard</h3>
                <button onClick={() => setIsOpen(false)} className="text-xs text-muted-foreground hover:text-foreground">Close</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
                <select
                    className="w-full bg-background border rounded-md p-2 text-sm"
                    value={subjectId}
                    onChange={e => setSubjectId(Number(e.target.value))}
                    required
                >
                    <option value="" disabled>Select Subject</option>
                    {subjects?.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>

                <input
                    placeholder="Question (Front)"
                    className="w-full bg-background border rounded-md p-2 text-sm"
                    value={question}
                    onChange={e => setQuestion(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Answer (Back)"
                    className="w-full bg-background border rounded-md p-2 text-sm resize-none"
                    rows={2}
                    value={answer}
                    onChange={e => setAnswer(e.target.value)}
                    required
                />

                <button type="submit" className="w-full bg-primary text-primary-foreground py-2 rounded-md text-sm font-medium">
                    Add Card
                </button>
            </form>
        </div>
    );
}
