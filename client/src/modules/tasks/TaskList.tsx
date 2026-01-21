import { useLiveQuery } from "dexie-react-hooks";
import { db, type Task } from "../../db/db";
import { CheckCircle2, Circle, Clock, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function TaskList() {
    const tasks = useLiveQuery(() => db.tasks.orderBy("createdAt").reverse().toArray());

    if (!tasks) return <div>Loading tasks...</div>;

    if (tasks.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl">
                <p>No tasks yet. Add one to get started!</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
}

function TaskItem({ task }: { task: Task }) {
    const toggleStatus = async () => {
        const newStatus = task.status === 'done' ? 'todo' : 'done';
        await db.tasks.update(task.id!, { status: newStatus });
    };

    const deleteTask = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm('Delete this task?')) {
            await db.tasks.delete(task.id!);
        }
    };

    const isDone = task.status === 'done';

    return (
        <div
            className={cn(
                "group flex items-center gap-3 p-4 rounded-lg border bg-card transition-all hover:shadow-sm",
                isDone && "opacity-60 bg-muted/50"
            )}
        >
            <button
                onClick={toggleStatus}
                className={cn(
                    "transition-colors",
                    isDone ? "text-primary" : "text-muted-foreground hover:text-primary"
                )}
            >
                {isDone ? <CheckCircle2 size={22} /> : <Circle size={22} />}
            </button>

            <div className="flex-1 min-w-0">
                <p className={cn(
                    "font-medium truncate",
                    isDone && "line-through text-muted-foreground"
                )}>
                    {task.title}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    {task.priority !== 'low' && (
                        <span className={cn(
                            "px-1.5 py-0.5 rounded uppercase text-[10px] font-bold tracking-wider",
                            task.priority === 'high' ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" :
                                task.priority === 'medium' ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" : ""
                        )}>
                            {task.priority}
                        </span>
                    )}
                    {task.dueDate && (
                        <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {task.dueDate.toLocaleDateString()}
                        </span>
                    )}
                </div>
            </div>

            <button
                onClick={deleteTask}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive p-2"
                aria-label="Delete task"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
}
