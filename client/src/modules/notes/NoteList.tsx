import { useLiveQuery } from "dexie-react-hooks";
import { db, type Note } from "../../db/db";
import { Copy, Trash2, Tag, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export function NoteList() {
    const notes = useLiveQuery(() => db.notes.orderBy("createdAt").reverse().toArray());

    if (!notes) return <div>Loading notes...</div>;

    if (notes.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl">
                <p>No notes yet. Start writing!</p>
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
                <NoteCard key={note.id} note={note} />
            ))}
        </div>
    );
}

function NoteCard({ note }: { note: Note }) {
    const deleteNote = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm('Delete this note?')) {
            await db.notes.delete(note.id!);
        }
    };

    return (
        <div className="group relative p-5 rounded-xl border bg-card text-card-foreground hover:shadow-md transition-all flex flex-col gap-3 min-h-[180px]">
            <div className="flex justify-between items-start gap-4">
                <h3 className="font-semibold leading-tight line-clamp-2">{note.title || "Untitled Note"}</h3>
                <button
                    onClick={deleteNote}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive shrink-0"
                >
                    <Trash2 size={16} />
                </button>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-4 whitespace-pre-wrap flex-1">
                {note.content}
            </p>

            <div className="pt-3 flex items-center justify-between text-xs text-muted-foreground border-t">
                <div className="flex items-center gap-1">
                    <Tag size={12} />
                    <span className="capitalize">{note.type}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{note.createdAt.toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    );
}
