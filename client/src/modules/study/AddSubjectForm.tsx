import React, { useState } from 'react';
import { db } from '../../db/db';
import { Plus, X } from 'lucide-react';

const COLORS = [
    '#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981',
    '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef', '#f43f5e'
];

export function AddSubjectForm() {
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState('');
    const [color, setColor] = useState(COLORS[6]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        await db.subjects.add({
            name: name.trim(),
            color,
            syllabus: ''
        });

        setName('');
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-full py-3 border-2 border-dashed border-muted-foreground/20 rounded-lg text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-accent/5 transition-all flex items-center justify-center gap-2 font-medium"
            >
                <Plus size={20} />
                Add New Subject
            </button>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="p-4 rounded-xl border bg-card shadow-sm space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center">
                <input
                    autoFocus
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Subject Name (e.g. Advanced Calculus)"
                    className="bg-transparent text-lg font-bold placeholder:text-muted-foreground/50 border-none focus:ring-0 p-0 w-full"
                />
                <button type="button" onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
                    <X size={20} />
                </button>
            </div>

            <div className="flex gap-2 flex-wrap">
                {COLORS.map((c) => (
                    <button
                        key={c}
                        type="button"
                        onClick={() => setColor(c)}
                        className={`w-6 h-6 rounded-full transition-transform ${color === c ? 'scale-125 ring-2 ring-primary ring-offset-2' : 'hover:scale-110'}`}
                        style={{ backgroundColor: c }}
                    />
                ))}
            </div>

            <div className="flex justify-end pt-2 border-t">
                <button
                    type="submit"
                    disabled={!name.trim()}
                    className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                    Create Subject
                </button>
            </div>
        </form>
    );
}
