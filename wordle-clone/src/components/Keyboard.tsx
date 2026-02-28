import React from 'react';
import { LetterStatus } from '../type';

interface KeyboardProps {
    onKeyPress: (key: string) => void;
    letterStatuses: Record<string, LetterStatus>;
}

const Keyboard: React.FC<KeyboardProps> = ({ onKeyPress, letterStatuses }) => {
    const rows = [
        ['Й', 'Ц', 'У', 'К', 'Е', 'Н', 'Г', 'Ш', 'Щ', 'З', 'Х', 'Ъ'],
        ['Ф', 'Ы', 'В', 'А', 'П', 'Р', 'О', 'Л', 'Д', 'Ж', 'Э'],
        ['Я', 'Ч', 'С', 'М', 'И', 'Т', 'Ь', 'Б', 'Ю'],
    ];

    const handleClick = (key: string) => {
        if (key === 'Backspace') onKeyPress('Backspace');
        else if (key === 'Enter') onKeyPress('Enter');
        else onKeyPress(key);
    };

    return (
        <div className="keyboard">
            {rows.map((row, i) => (
                <div key={i} className="keyboard-row">
                    {row.map(key => {
                        const status = letterStatuses[key] || '';
                        return (
                            <button
                                key={key}
                                className={`key ${status}`}
                                onClick={() => handleClick(key)}
                            >
                                {key}
                            </button>
                        );
                    })}
                </div>
            ))}
            <div className="keyboard-row">
                <button className="key wide" onClick={() => handleClick('Enter')}>Enter</button>
                <button className="key wide" onClick={() => handleClick('Backspace')}>⌫</button>
            </div>
        </div>
    );
};

export default Keyboard;