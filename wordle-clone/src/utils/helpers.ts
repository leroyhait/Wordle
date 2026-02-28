import { LetterStatus } from '../type';
import { VALID_WORDS } from './wordlist';

export const isValidWord = (word: string): boolean => {
    const upperWord = word.toUpperCase();

    return VALID_WORDS.some(w => w.toUpperCase() === upperWord);
};

export const evaluateGuess = (guess: string, answer: string): LetterStatus[] => {
    const result: LetterStatus[] = Array(5).fill('absent');

    const answerChars = answer.toUpperCase().split('');
    const guessChars = guess.toUpperCase().split('');

    for (let i = 0; i < 5; i++) {
        if (guessChars[i] === answerChars[i]) {
            result[i] = 'correct';
            answerChars[i] = '';
            guessChars[i] = '';
        }
    }

    for (let i = 0; i < 5; i++) {
        if (guessChars[i] && answerChars.includes(guessChars[i])) {
            result[i] = 'present';
            const idx = answerChars.indexOf(guessChars[i]);
            answerChars[idx] = '';
        }
    }

    return result;
};