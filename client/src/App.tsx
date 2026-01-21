import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useState } from 'react';
import { Dashboard } from './modules/dashboard/Dashboard';
import { SubjectList } from './modules/study/SubjectList';
import { AddSubjectForm } from './modules/study/AddSubjectForm';
import { SubjectDetail } from './modules/study/SubjectDetail';
import { AIChat } from './modules/ai/AIChat';

function Study() {
    const [selectedSubject, setSelectedSubject] = useState<number | null>(null);

    if (selectedSubject) {
        return <SubjectDetail subjectId={selectedSubject} onBack={() => setSelectedSubject(null)} />;
    }

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Study</h2>
                <p className="text-muted-foreground">Manage your subjects and syllabi.</p>
            </div>

            <AddSubjectForm />
            <SubjectList onSelect={setSelectedSubject} />
        </div>
    );
}

function Ask() {
    return (
        <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold tracking-tight mb-2">Ask Anything</h2>
            <AIChat />
        </div>
    );
}

import { TaskList } from './modules/tasks/TaskList';
import { AddTaskForm } from './modules/tasks/AddTaskForm';

function Tasks() {
    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Tasks</h2>
                <p className="text-muted-foreground">Manage your priorities and deadlines.</p>
            </div>

            <AddTaskForm />
            <TaskList />
        </div>
    );
}



import { NoteList } from './modules/notes/NoteList';
import { AddNoteForm } from './modules/notes/AddNoteForm';

function Notes() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Notes</h2>
                <p className="text-muted-foreground">Capture your thoughts and ideas.</p>
            </div>

            <AddNoteForm />
            <NoteList />
        </div>
    );
}

import { FlashcardList } from './modules/flashcards/FlashcardList';
import { QuizGenerator } from './modules/quizzes/QuizGenerator';
import { AnalyticsDashboard } from './modules/analytics/AnalyticsDashboard';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/study" element={<Study />} />
                    <Route path="/flashcards" element={<FlashcardList />} />
                    <Route path="/quizzes" element={<QuizGenerator />} />
                    <Route path="/notes" element={<Notes />} />
                    <Route path="/analytics" element={<AnalyticsDashboard />} />
                    <Route path="/ask" element={<Ask />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
