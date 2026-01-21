import { useState, useEffect } from 'react';
import { db, type Flashcard } from '../../db/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { X, RotateCcw, Check, ArrowRight } from 'lucide-react';

interface StudyModeProps {
    subjectId: number;
    onExit: () => void;
}

export function StudyMode({ subjectId, onExit }: StudyModeProps) {
    const [cards, setCards] = useState<Flashcard[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [complete, setComplete] = useState(false);

    useEffect(() => {
        db.flashcards.where('subjectId').equals(subjectId).toArray().then(deck => {
            // Simple shuffle
            setCards(deck.sort(() => Math.random() - 0.5));
        });
    }, [subjectId]);

    if (cards.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
                <p className="text-muted-foreground">No cards in this deck.</p>
                <button onClick={onExit} className="text-primary hover:underline">Go Back</button>
            </div>
        )
    }

    if (complete) {
        return (
            <div className="flex flex-col items-center justify-center h-96 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center">
                    <Check size={32} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold">Session Complete!</h2>
                    <p className="text-muted-foreground">You reviewed {cards.length} cards.</p>
                </div>
                <button onClick={onExit} className="bg-primary text-primary-foreground px-6 py-2 rounded-md">Back to Decks</button>
            </div>
        )
    }

    const currentCard = cards[currentIndex];

    const handleRate = (quality: number) => {
        // In a real SR system, we'd update the 'box' and 'nextReviewDate' here
        // For MVP, we just inspect the card.
        if (currentIndex < cards.length - 1) {
            setIsFlipped(false);
            setCurrentIndex(p => p + 1);
        } else {
            setComplete(true);
        }
    };

    return (
        <div className="max-w-xl mx-auto space-y-8 py-8">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Card {currentIndex + 1} of {cards.length}</span>
                <button onClick={onExit}><X size={20} /></button>
            </div>

            <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="relative h-80 w-full perspective-1000 cursor-pointer group"
            >
                <div className={`relative w-full h-full text-center transition-transform duration-500 transform-style-3d border rounded-2xl bg-card shadow-lg flex items-center justify-center p-8 ${isFlipped ? 'rotate-y-180' : ''}`}>
                    {/* Front */}
                    <div className={`absolute w-full h-full backface-hidden flex items-center justify-center flex-col gap-4 ${isFlipped ? 'hidden' : 'block'}`}>
                        <span className="text-xs uppercase tracking-widest text-muted-foreground">Question</span>
                        <p className="text-2xl font-bold">{currentCard.question}</p>
                        <p className="text-xs text-muted-foreground mt-8">(Tap to flip)</p>
                    </div>

                    {/* Back - Simplified since we don't have real 3d classes in tailwind standard without plugins sometimes, using conditional rendering for safety */}
                    {isFlipped && (
                        <div className="absolute w-full h-full backface-hidden flex items-center justify-center flex-col gap-4 rotate-y-180 bg-accent/5">
                            <span className="text-xs uppercase tracking-widest text-muted-foreground">Answer</span>
                            <p className="text-xl">{currentCard.answer}</p>
                        </div>
                    )}
                </div>
            </div>

            {isFlipped ? (
                <div className="grid grid-cols-3 gap-4">
                    <button onClick={() => handleRate(1)} className="p-4 rounded-lg bg-red-100 dark:bg-red-900/20 text-red-700 font-medium hover:bg-red-200 transition-colors">Hard</button>
                    <button onClick={() => handleRate(3)} className="p-4 rounded-lg bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 font-medium hover:bg-yellow-200 transition-colors">Good</button>
                    <button onClick={() => handleRate(5)} className="p-4 rounded-lg bg-green-100 dark:bg-green-900/20 text-green-700 font-medium hover:bg-green-200 transition-colors">Easy</button>
                </div>
            ) : (
                <div className="flex justify-center">
                    <button onClick={() => setIsFlipped(true)} className="flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-3 rounded-full font-medium hover:bg-secondary/80 transition-all">
                        Show Answer <ArrowRight size={16} />
                    </button>
                </div>
            )}
        </div>
    );
}
