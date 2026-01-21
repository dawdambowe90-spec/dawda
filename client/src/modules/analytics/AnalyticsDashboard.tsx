import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/db';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function AnalyticsDashboard() {
    const quizResults = useLiveQuery(() => db.quizResults.toArray());
    const tasks = useLiveQuery(() => db.tasks.toArray());

    // Aggregate Quiz Scores by Subject (Mocking subject names for simplicity or would join)
    const quizData = quizResults?.reduce((acc: any[], curr) => {
        const existing = acc.find(a => a.subjectId === curr.subjectId);
        if (existing) {
            existing.score += curr.score;
            existing.total += curr.total;
        } else {
            acc.push({ subjectId: curr.subjectId, score: curr.score, total: curr.total });
        }
        return acc;
    }, []) || [];

    const chartData = [
        { name: 'Tasks Done', value: tasks?.filter(t => t.status === 'done').length || 0 },
        { name: 'Tasks Pending', value: tasks?.filter(t => t.status === 'todo').length || 0 },
        { name: 'Quizzes Taken', value: quizResults?.length || 0 },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Analytics</h1>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border bg-card h-[300px]">
                    <h3 className="font-semibold mb-4">Activity Overview</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <XAxis dataKey="name" stroke="#888888" fontSize={12} />
                            <YAxis stroke="#888888" fontSize={12} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1f2937', color: '#fff', borderRadius: '8px' }}
                            />
                            <Bar dataKey="value" fill="#adfa1d" radius={[4, 4, 0, 0]}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : index === 1 ? '#f59e0b' : '#3b82f6'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="p-6 rounded-xl border bg-card">
                    <h3 className="font-semibold mb-4">Study Performance</h3>
                    {quizData.length === 0 ? (
                        <div className="flex items-center justify-center h-48 text-muted-foreground">
                            No quiz data yet.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {quizData.map(q => (
                                <div key={q.subjectId} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span>Subject #{q.subjectId}</span>
                                        <span>{Math.round((q.score / q.total) * 100)}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary"
                                            style={{ width: `${(q.score / q.total) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
