import React from 'react';
import { Letter } from '../type';
import Row from './Row';

interface GridProps {
    guesses: Letter[][];
    currentGuess: Letter[];
    currentRow: number;
}

const Grid: React.FC<GridProps> = ({ guesses, currentGuess, currentRow }) => {
    const rows = [];

    for (let i = 0; i < guesses.length; i++) {
        rows.push(<Row key={i} letters={guesses[i]} />);
    }

    if (currentRow < 6 && guesses.length < 6) {
        rows.push(<Row key="current" letters={currentGuess} isActive={true} />);
    }

    const emptyRowsCount = 6 - rows.length;
    for (let i = 0; i < emptyRowsCount; i++) {
        const emptyLetters = Array(5).fill({ char: '', status: 'empty' });
        rows.push(<Row key={`empty-${i}`} letters={emptyLetters} />);
    }

    return <div className="grid">{rows}</div>;
};

export default Grid;