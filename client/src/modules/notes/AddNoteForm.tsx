import React, { useState } from 'react';
import { db } from '../../db/db';
import { Plus, X } from 'lucide-react';

export function AddNoteForm() {
    const [isOpen, setIsOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [type, setType] = useState<'quick' | 'subject' | 'journal'>('quick');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim() && !title.trim()) return;

        await db.notes.add({
            title: title.trim(),
            content: content.trim(),
            type,
            tags: [],
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        setTitle('');
        setContent('');
        setType('quick');
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-full py-3 border-2 border-dashed border-muted-foreground/20 rounded-lg text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-accent/5 transition-all flex items-center justify-center gap-2 font-medium"
            >
                <Plus size={20} />
                Create New Note
            </button>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="p-4 rounded-xl border bg-card shadow-sm space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start">
                <input
                    autoFocus
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Note Title"
                    className="bg-transparent text-lg font-bold placeholder:text-muted-foreground/50 border-none focus:ring-0 p-0 w-full"
                />
                <button type="button" onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
                    <X size={20} />
                </button>
            </div>

            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write something..."
                className="w-full h-32 bg-transparent resize-none focus:ring-0 border-none p-0 leading-relaxed"
            />

            <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex gap-2">
                    {(['quick', 'subject', 'journal'] as const).map((t) => (
                        <button
                            key={t}
                            type="button"
                            onClick={() => setType(t)}
                            className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors ${type === t
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                                }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                <button
                    type="submit"
                    disabled={!content.trim() && !title.trim()}
                    className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                    Save Note
                </button>
            </div>
        </form>
    );
}
