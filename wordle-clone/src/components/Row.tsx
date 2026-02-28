import React from 'react';
import { Letter } from '../type';
import Cell from './Cell';

interface RowProps {
    letters: Letter[];
    isActive?: boolean;
}

const Row: React.FC<RowProps> = ({ letters, isActive }) => {
    return (
        <div className="row">
            {letters.map((letter, idx) => (
                <Cell
                    key={idx}
                    letter={letter.char}
                    status={letter.status}
                    isActive={isActive && letter.char !== ''}
                    index={idx}
                />
            ))}
        </div>
    );
};

export default Row;