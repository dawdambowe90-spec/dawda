import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/db';
import { aiService } from '../ai/aiService';
import { ArrowLeft, BookOpen, BrainCircuit, Sparkles } from 'lucide-react';

interface SubjectDetailProps {
    subjectId: number;
    onBack: () => void;
}

export function SubjectDetail({ subjectId, onBack }: SubjectDetailProps) {
    const subject = useLiveQuery(() => db.subjects.get(subjectId), [subjectId]);
    const [loading, setLoading] = useState(false);
    const [aiResponse, setAiResponse] = useState<string | null>(null);

    if (!subject) return <div>Loading...</div>;

    const generateStudyPlan = async () => {
        setLoading(true);
        const prompt = `Create a simple 3-step study plan for: ${subject.name}. Be concise and encouraging.`;
        const res = await aiService.chat([{ role: 'user', content: prompt }]);
        setAiResponse(res.content);
        setLoading(false);
    };

    return (
        <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft size={16} /> Back to Subjects
            </button>

            <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center text-white shadow-md" style={{ backgroundColor: subject.color }}>
                    <BookOpen size={32} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold">{subject.name}</h1>
                    <p className="text-muted-foreground">Study Assistant</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border bg-card space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                        <BrainCircuit size={18} className="text-primary" />
                        AI Tutor
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        Ask the AI to generate a study plan or explain a difficult concept in {subject.name}.
                    </p>

                    {!aiResponse ? (
                        <button
                            onClick={generateStudyPlan}
                            disabled={loading}
                            className="w-full py-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2"
                        >
                            {loading ? <span className="animate-spin">⏳</span> : <Sparkles size={16} />}
                            Generate Study Plan
                        </button>
                    ) : (
                        <div className="bg-muted p-4 rounded-lg text-sm whitespace-pre-wrap animate-in fade-in">
                            {aiResponse}
                            <button onClick={() => setAiResponse(null)} className="block mt-4 text-xs text-primary underline">Clear</button>
                        </div>
                    )}
                </div>

                <div className="p-6 rounded-xl border bg-card">
                    <h3 className="font-semibold mb-4">Syllabus & Topics</h3>
                    <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                        <p>No topics added yet.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
