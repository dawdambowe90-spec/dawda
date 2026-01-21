import { useState } from 'react';
import { useLiveQuery } from "dexie-react-hooks";
import { db, type Flashcard } from "../../db/db";
import { Plus, Trash2, BrainCircuit } from "lucide-react";
import { StudyMode } from './StudyMode';

export function FlashcardList() {
    const [studySubjectId, setStudySubjectId] = useState<number | null>(null);
    const subjects = useLiveQuery(() => db.subjects.toArray());
    const allCards = useLiveQuery(() => db.flashcards.toArray());

    if (!subjects || !allCards) return <div>Loading decks...</div>;

    if (studySubjectId) {
        return <StudyMode subjectId={studySubjectId} onExit={() => setStudySubjectId(null)} />;
    }

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {subjects.map(subject => {
                    const count = allCards.filter(c => c.subjectId === subject.id).length;
                    return (
                        <div key={subject.id} className="p-6 rounded-xl border bg-card hover:shadow-md transition-all flex flex-col justify-between h-40">
                            <div>
                                <h3 className="font-bold text-lg">{subject.name}</h3>
                                <p className="text-muted-foreground text-sm">{count} cards</p>
                            </div>
                            <div className="flex justify-end">
                                <button
                                    onClick={() => setStudySubjectId(subject.id!)}
                                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90"
                                >
                                    <BrainCircuit size={16} /> Study Deck
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
