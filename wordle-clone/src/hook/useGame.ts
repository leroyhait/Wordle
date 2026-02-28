import { useState, useEffect, useCallback } from 'react';
import { GameState, Letter } from '../type';
import { getTodaysAnswer } from '../utils/words';
import { evaluateGuess, isValidWord } from '../utils/helpers';

const MAX_ROWS = 6;
const WORD_LENGTH = 5;

const initialCurrentGuess = (): Letter[] =>
    Array(WORD_LENGTH).fill({ char: '', status: 'empty' });

export const useGame = (): {
    gameState: GameState;
    handleKeyPress: (key: string) => { error?: string } | void;
    resetGame: () => void;
} => {
    const [gameState, setGameState] = useState<GameState>(() => ({
        guesses: [],
        currentGuess: initialCurrentGuess(),
        currentRow: 0,
        gameOver: false,
        win: false,
        answer: getTodaysAnswer(),
    }));

    const handleKeyPress = useCallback(
        (key: string) => {
            if (gameState.gameOver) return { error: 'Игра окончена' };

            if (key === 'Enter') {
                const currentWord = gameState.currentGuess.map(l => l.char).join('');
                if (currentWord.length !== WORD_LENGTH) {
                    return { error: 'Недостаточно букв' };
                }
                if (!isValidWord(currentWord)) {
                    return { error: 'Слово не найдено в словаре' };
                }

                const statuses = evaluateGuess(currentWord, gameState.answer);
                const newGuess: Letter[] = currentWord.split('').map((char, i) => ({
                    char,
                    status: statuses[i],
                }));

                const win = statuses.every(s => s === 'correct');
                const newRow = gameState.currentRow + 1;
                const gameOver = win || newRow >= MAX_ROWS;

                setGameState(prev => ({
                    ...prev,
                    guesses: [...prev.guesses, newGuess],
                    currentGuess: initialCurrentGuess(),
                    currentRow: newRow,
                    gameOver,
                    win,
                }));
                return;
            }

            if (key === 'Backspace') {
                setGameState(prev => {
                    const newCurrent = [...prev.currentGuess];
                    for (let i = WORD_LENGTH - 1; i >= 0; i--) {
                        if (newCurrent[i].char) {
                            newCurrent[i] = { char: '', status: 'empty' };
                            break;
                        }
                    }
                    return { ...prev, currentGuess: newCurrent };
                });
                return;
            }

            if (/^[А-ЯЁ]$/i.test(key) && !gameState.gameOver) {
                const upperKey = key.toUpperCase();
                setGameState(prev => {
                    const newCurrent = [...prev.currentGuess];
                    const emptyIndex = newCurrent.findIndex(l => !l.char);
                    if (emptyIndex !== -1) {
                        newCurrent[emptyIndex] = { char: upperKey, status: 'empty' };
                    }
                    return { ...prev, currentGuess: newCurrent };
                });
            }
        },
        [gameState]
    );

    useEffect(() => {
        const listener = (e: KeyboardEvent) => {
            handleKeyPress(e.key);
        };
        window.addEventListener('keydown', listener);
        return () => window.removeEventListener('keydown', listener);
    }, [handleKeyPress]);

    const resetGame = () => {
        setGameState({
            guesses: [],
            currentGuess: initialCurrentGuess(),
            currentRow: 0,
            gameOver: false,
            win: false,
            answer: getTodaysAnswer(),
        });
    };
    return { gameState, handleKeyPress, resetGame };
};