import { VALID_WORDS } from './wordlist';

export const getTodaysAnswer = (): string => {
    const index = Math.floor(Math.random() * VALID_WORDS.length);
    return VALID_WORDS[index];
};

export { VALID_WORDS };