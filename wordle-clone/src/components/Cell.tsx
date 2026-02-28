import React, { useEffect, useState } from 'react';
import { LetterStatus } from '../type';

interface CellProps {
    letter: string;
    status: LetterStatus;
    isActive?: boolean;
    index?: number;
    onFlipComplete?: () => void;
}

const Cell: React.FC<CellProps> = ({ letter, status, isActive, index = 0, onFlipComplete }) => {
    const [flip, setFlip] = useState(false);
    const [prevStatus, setPrevStatus] = useState(status);
    useEffect(() => {
        if (status !== 'empty' && status !== prevStatus) {
            setFlip(true);
            setPrevStatus(status);
        }
    }, [status, prevStatus]);

    const handleAnimationEnd = () => {
        if (flip) {
            setFlip(false);
            onFlipComplete?.();
        }
    };

    const classes = [
        'cell',
        status !== 'empty' ? status : '',
        isActive && letter !== '' ? 'pop' : '',
        flip ? 'flip' : '',
    ].filter(Boolean).join(' ')

    const animationDelay = flip ? `${index * 0.3}s` : '0s';

    return (
        <div
            className={classes}
            onAnimationEnd={handleAnimationEnd}
            style={{ animationDelay }}
        >
            {letter}
        </div>
    );
};

export default Cell;