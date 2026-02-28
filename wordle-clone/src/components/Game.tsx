import React, {useEffect, useState} from 'react';
import { useGame } from '../hook/useGame';
import Grid from './Grid';
import Keyboard from './Keyboard';
import Toast from './Toast';
import { LetterStatus } from '../type';
import { useStats } from '../hook/useStats';


const Game: React.FC = () => {
    const { gameState, handleKeyPress, resetGame } = useGame();
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [toast, setToast] = useState<string | null>(null);
    const { stats, recordWin, recordLoss,resetStats } = useStats();
    const [gameRecorded, setGameRecorded] = useState(false);
    const letterStatuses: Record<string, LetterStatus> = {};
    gameState.guesses.flat().forEach(({ char, status }) => {
        if (char && status !== 'empty') {
            if (
                !letterStatuses[char] ||
                status === 'correct' ||
                (status === 'present' && letterStatuses[char] !== 'correct')
            ) {
                letterStatuses[char] = status;
            }
        }
    });

    const onKeyPress = (key: string) => {
        const result = handleKeyPress(key);
        if (result && result.error) {
            setToast(result.error);
        }
    };

    useEffect(() => {
        if (gameState.gameOver && !gameRecorded) {
            if (gameState.win) recordWin();
            else recordLoss();
            setGameRecorded(true);
        }
    }, [gameState.gameOver, gameState.win, gameRecorded, recordWin, recordLoss]);

    const handleReset = () => {
        resetGame();
        setGameRecorded(false);
        setToast(null);
    };

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    return (
        <div className="game">
            <div className="game-header">
                <h1>WORDLE</h1>
                <button className="theme-toggle" onClick={toggleTheme}>
                    <span>{theme === 'light' ? '🌙' : '☀️'}</span>
                </button>
            </div>

            <div className="stats">
                <p>Выигрыши: {stats.wins}</p>
                <p>Проигрыши: {stats.losses}</p>
                <button onClick={resetStats} className="reset-stats">
                    Сбросить статистику
                </button>
            </div>

            {gameState.gameOver && (
                <div className="message">
                    {gameState.win
                        ? 'Вы угадали слово!'
                        : `Вы проиграли. Слово: ${gameState.answer}`}
                    <button onClick={handleReset}>Новая игра</button>
                </div>
            )}

            <Grid
                guesses={gameState.guesses}
                currentGuess={gameState.currentGuess}
                currentRow={gameState.currentRow}
            />

            <Keyboard onKeyPress={onKeyPress} letterStatuses={letterStatuses}/>

            {toast && <Toast message={toast} onClose={() => setToast(null)}/>}
        </div>
    );
};

export default Game;