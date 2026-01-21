import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/db';
import { aiService } from '../ai/aiService';
import { BrainCircuit, CheckCircle, XCircle } from 'lucide-react';

interface Question {
    question: string;
    options: string[];
    correctIndex: number;
}

export function QuizGenerator() {
    const [subjectId, setSubjectId] = useState<number | ''>('');
    const [loading, setLoading] = useState(false);
    const [quiz, setQuiz] = useState<Question[] | null>(null);
    const [answers, setAnswers] = useState<number[]>([]);
    const [score, setScore] = useState<number | null>(null);

    const subjects = useLiveQuery(() => db.subjects.toArray());

    const generateQuiz = async () => {
        if (!subjectId) return;
        const subject = subjects?.find(s => s.id === Number(subjectId));
        if (!subject) return;

        setLoading(true);
        setQuiz(null);
        setScore(null);
        setAnswers([]);

        const prompt = `Generate a 3-question multiple choice quiz for "${subject.name}". 
     Format strictly as JSON: [{"question": "...", "options": ["A", "B", "C", "D"], "correctIndex": 0}, ...]`;

        try {
            const res = await aiService.chat([{ role: 'user', content: prompt }]);
            // Basic parsing attempt - in production need robust JSON extraction
            const jsonStr = res.content.substring(res.content.indexOf('['), res.content.lastIndexOf(']') + 1);
            const parsed = JSON.parse(jsonStr);
            setQuiz(parsed);
        } catch (e) {
            alert("Failed to generate quiz. Is the Brain online?");
            console.error(e);
        }
        setLoading(false);
    };

    const handleSubmit = async () => {
        if (!quiz) return;
        let correct = 0;
        quiz.forEach((q, i) => {
            if (answers[i] === q.correctIndex) correct++;
        });
        setScore(correct);

        if (subjectId) {
            await db.quizResults.add({
                subjectId: Number(subjectId),
                score: correct,
                total: quiz.length,
                createdAt: new Date()
            });
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="p-6 rounded-xl border bg-card">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <BrainCircuit className="text-primary" /> AI Quiz Generator
                </h2>

                <div className="flex gap-4">
                    <select
                        className="flex-1 bg-background border rounded-md p-2"
                        value={subjectId}
                        onChange={(e) => setSubjectId(Number(e.target.value))}
                    >
                        <option value="" disabled>Select Subject</option>
                        {subjects?.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                    <button
                        onClick={generateQuiz}
                        disabled={loading || !subjectId}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium disabled:opacity-50"
                    >
                        {loading ? "Generating..." : "Create Quiz"}
                    </button>
                </div>
            </div>

            {quiz && (
                <div className="space-y-6 animate-in slide-in-from-bottom duration-500">
                    {quiz.map((q, i) => (
                        <div key={i} className="p-6 rounded-xl border bg-card">
                            <p className="font-semibold text-lg mb-4">{i + 1}. {q.question}</p>
                            <div className="space-y-2">
                                {q.options.map((opt, optIdx) => (
                                    <button
                                        key={optIdx}
                                        disabled={score !== null}
                                        onClick={() => {
                                            const newAns = [...answers];
                                            newAns[i] = optIdx;
                                            setAnswers(newAns);
                                        }}
                                        className={`w-full text-left p-3 rounded-lg border transition-all ${answers[i] === optIdx
                                                ? 'bg-primary/10 border-primary shadow-sm'
                                                : 'hover:bg-accent'
                                            } ${score !== null && optIdx === q.correctIndex
                                                ? 'bg-green-100 border-green-500 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                                                : ''
                                            } ${score !== null && answers[i] === optIdx && answers[i] !== q.correctIndex
                                                ? 'bg-red-100 border-red-500 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                                                : ''
                                            }`}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}

                    {score === null ? (
                        <button onClick={handleSubmit} className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-bold text-lg shadow-lg hover:bg-primary/90">
                            Submit Answers
                        </button>
                    ) : (
                        <div className="p-6 rounded-xl bg-muted text-center space-y-2">
                            <p className="text-2xl font-bold">Score: {score} / {quiz.length}</p>
                            <p className="text-muted-foreground">Result saved to history!</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
