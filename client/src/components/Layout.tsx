import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, BookOpen, PenTool, Calendar, Zap, Layers, BrainCircuit, PieChart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Layout({ children }: { children: React.ReactNode }) {
    const location = useLocation();

    const navItems = [
        { icon: LayoutDashboard, label: 'Today', path: '/' },
        { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
        { icon: BookOpen, label: 'Study', path: '/study' },
        { icon: Layers, label: 'Flashcards', path: '/flashcards' },
        { icon: BrainCircuit, label: 'Quizzes', path: '/quizzes' },
        { icon: PenTool, label: 'Notes', path: '/notes' },
        { icon: PieChart, label: 'Analytics', path: '/analytics' },
        { icon: Zap, label: 'Ask Brain', path: '/ask' },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
            {/* Mobile Header */}
            <header className="md:hidden p-4 border-b flex items-center justify-between bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                <h1 className="text-xl font-bold tracking-tight">DAWDA</h1>
                <div className="w-8 h-8 rounded-full bg-primary/10" />
            </header>

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 border-r p-6 min-h-screen sticky top-0">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold tracking-tight">DAWDA</h1>
                    <p className="text-xs text-muted-foreground mt-1">Offline & Private</p>
                </div>

                <nav className="space-y-2 flex-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                                    isActive
                                        ? "bg-primary text-primary-foreground"
                                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                )}
                            >
                                <Icon size={18} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto pt-6 border-t">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span>System Online</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8 max-w-5xl mx-auto w-full animate-in fade-in duration-500">
                {children}
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t bg-card/80 backdrop-blur-md p-2 flex justify-around z-50 pb-safe">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex flex-col items-center gap-1 p-2 rounded-md transition-colors",
                                isActive ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            <Icon size={20} />
                            <span className="text-[10px] font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}

// Simple utils helper since we don't have the full @/lib/utils yet
function cn(...inputs: (string | undefined | null | false)[]) {
    return inputs.filter(Boolean).join(' ');
}
