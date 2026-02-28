import { useState, useEffect } from 'react';

interface Stats {
    wins: number;
    losses: number;
}

const STORAGE_KEY = 'wordly-stats';

export const useStats = () => {
    const [stats, setStats] = useState<Stats>({ wins: 0, losses: 0 });

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) setStats(JSON.parse(stored));
    }, []);

    const recordWin = () => {
        const newStats = { ...stats, wins: stats.wins + 1 };
        setStats(newStats);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newStats));
    };

    const recordLoss = () => {
        const newStats = { ...stats, losses: stats.losses + 1 };
        setStats(newStats);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newStats));
    };

    const resetStats = () => {
        const newStats = { wins: 0, losses: 0 };
        setStats(newStats);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newStats));
    };

    return { stats, recordWin, recordLoss, resetStats };
};