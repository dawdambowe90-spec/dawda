import { useLiveQuery } from "dexie-react-hooks";
import { db, type Subject } from "../../db/db";
import { Book, MoreVertical, Trash2 } from "lucide-react";

interface SubjectListProps {
    onSelect?: (id: number) => void;
}

export function SubjectList({ onSelect }: SubjectListProps) {
    const subjects = useLiveQuery(() => db.subjects.toArray());

    if (!subjects) return <div>Loading subjects...</div>;

    if (subjects.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl">
                <p>No subjects added. Add your courses!</p>
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
                <SubjectCard key={subject.id} subject={subject} onClick={() => onSelect?.(subject.id!)} />
            ))}
        </div>
    );
}

function SubjectCard({ subject, onClick }: { subject: Subject; onClick?: () => void }) {
    const deleteSubject = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm(`Delete ${subject.name}? This cannot be undone.`)) {
            await db.subjects.delete(subject.id!);
        }
    }

    return (
        <div
            onClick={onClick}
            className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:shadow-sm transition-all group cursor-pointer active:scale-95"
        >
            <div
                className="w-12 h-12 rounded-lg flex items-center justify-center text-white shadow-sm"
                style={{ backgroundColor: subject.color }}
            >
                <Book size={20} />
            </div>

            <div className="flex-1">
                <h3 className="font-semibold">{subject.name}</h3>
                <p className="text-xs text-muted-foreground">0 topics • 0 notes</p>
            </div>

            <button onClick={deleteSubject} className="opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-destructive transition-all">
                <Trash2 size={18} />
            </button>
        </div>
    );
}
