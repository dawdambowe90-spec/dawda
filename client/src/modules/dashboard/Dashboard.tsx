import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../../db/db";
import { CheckSquare, Zap, Target } from "lucide-react";

export function Dashboard() {
    const stats = useLiveQuery(async () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const taskCount = await db.tasks.where('status').equals('todo').count();
        const doneCount = await db.tasks.where('status').equals('done').count();
        const noteCount = await db.notes.count();

        // Placeholder for when we implement habits fully
        const habitCount = await db.habits.count();

        return { taskCount, doneCount, noteCount, habitCount };
    });

    const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Today</h2>
                    <p className="text-muted-foreground">{dateStr}</p>
                </div>
                <div className="text-right">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">System Status</span>
                    <p className="text-green-500 font-medium flex items-center gap-1 justify-end text-sm"><Zap size={14} /> Online</p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm flex flex-col justify-between">
                    <div className="flex items-center gap-3 text-muted-foreground mb-2">
                        <CheckSquare size={18} />
                        <span className="text-sm font-medium">Pending Tasks</span>
                    </div>
                    <p className="text-4xl font-bold">{stats?.taskCount ?? '-'}</p>
                    <div className="mt-2 text-xs text-muted-foreground">
                        {stats?.doneCount ?? 0} tasks completed today
                    </div>
                </div>

                <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm flex flex-col justify-between">
                    <div className="flex items-center gap-3 text-muted-foreground mb-2">
                        <Target size={18} />
                        <span className="text-sm font-medium">Active Habits</span>
                    </div>
                    <p className="text-4xl font-bold">{stats?.habitCount ?? 0}</p>
                    <div className="mt-2 text-xs text-muted-foreground">
                        Streak maintenance required
                    </div>
                </div>

                <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm flex flex-col justify-between">
                    <div className="flex items-center gap-3 text-muted-foreground mb-2">
                        <Zap size={18} />
                        <span className="text-sm font-medium">Energy Level</span>
                    </div>
                    <div className="flex items-end gap-1 h-12">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className={`w-full rounded-t-md ${i <= 3 ? 'bg-primary' : 'bg-primary/20'}`} style={{ height: `${i * 20}%` }} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="p-6 rounded-xl border bg-card">
                    <h3 className="font-semibold mb-4">Focus Area</h3>
                    <div className="flex items-center justify-center h-32 text-muted-foreground border-2 border-dashed rounded-lg bg-accent/5">
                        No active session
                    </div>
                </div>
                <div className="p-6 rounded-xl border bg-card">
                    <h3 className="font-semibold mb-4">Quick Capture</h3>
                    <textarea
                        className="w-full bg-accent/10 rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="What's on your mind?..."
                        rows={3}
                    />
                </div>
            </div>
        </div>
    );
}
