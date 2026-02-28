export type LetterStatus = 'correct' | 'present' | 'absent' | 'empty';

export interface Letter {
    char: string;
    status: LetterStatus;
}

export interface GameState {
    guesses: Letter[][];
    currentGuess: Letter[];
    currentRow: number;
    gameOver: boolean;
    win: boolean;
    answer: string;
}