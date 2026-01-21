import React, { useState } from 'react';
import { db } from '../../db/db';
import { Plus } from 'lucide-react';

export function AddTaskForm() {
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        await db.tasks.add({
            title: title.trim(),
            status: 'todo',
            priority,
            createdAt: new Date(),
        });

        setTitle('');
        setPriority('medium');
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-full py-3 border-2 border-dashed border-muted-foreground/20 rounded-lg text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-accent/5 transition-all flex items-center justify-center gap-2 font-medium"
            >
                <Plus size={20} />
                Add New Task
            </button>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="p-4 rounded-lg border bg-card shadow-sm space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div>
                <input
                    autoFocus
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What needs to be done?"
                    className="w-full bg-transparent text-lg font-medium placeholder:text-muted-foreground/50 border-none focus:ring-0 p-0"
                />
            </div>

            <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex gap-2">
                    {(['low', 'medium', 'high'] as const).map((p) => (
                        <button
                            key={p}
                            type="button"
                            onClick={() => setPriority(p)}
                            className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors ${priority === p
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                                }`}
                        >
                            {p}
                        </button>
                    ))}
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={!title.trim()}
                        className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 transition-colors"
                    >
                        Add Task
                    </button>
                </div>
            </div>
        </form>
    );
}
