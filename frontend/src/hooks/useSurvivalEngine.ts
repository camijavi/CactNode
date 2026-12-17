import { useCallback, useState } from "react";

export interface UseSurvivalEngineResult {
    hearts: number;
    maxHearts: number;
    score: number;
    streak: number;
    multiplier: number;
    round: number;
    isGameOver: boolean;
    recordCorrectRound: (basePoints?: number) => void;
    recordMistake: () => void;
    advanceRound: () => void;
    resetSurvival: () => void;
}

const MAX_HEARTS = 3;

function getMultiplier(streak: number): number {
    if (streak >= 5) return 3.0;
    if (streak >= 3) return 2.0;
    if (streak >= 1) return 1.5;
    return 1.0;
}

export function UseSurvivalEngine(): UseSurvivalEngineResult{
    const [hearts, setHearts] = useState<number>(MAX_HEARTS);
    const [score, setScore] = useState<number>(0);
    const [streak, setStreak] = useState<number>(0);
    const [round, setRound] = useState<number>(1);


    const multiplier = getMultiplier(streak);
    const isGameOver = hearts <= 0;

    const recordCorrectRound = useCallback(
        (basePoints: number = 100) => {
            if (hearts <= 0) return;
            const nextStreak = streak + 1;
            const activeMultiplier = getMultiplier(nextStreak);
            setStreak(nextStreak);
            setScore((prev) => prev + Math.round(basePoints * activeMultiplier));
        },
        [hearts, streak],
    );

    const recordMistake = useCallback(() => {
        setStreak(0);
        setHearts((prev) => Math.max(0, prev - 1));
    }, [])

    const advanceRound = useCallback(() =>{
        setRound((prev) => prev + 1);
    }, []);

    const resetSurvival = useCallback(() => {
        setHearts(MAX_HEARTS);
        setScore(0);
        setStreak(0);
        setRound(1);
    }, []);

    return {
        hearts,
        maxHearts: MAX_HEARTS,
        score,
        streak,
        multiplier,
        round,
        isGameOver,
        recordCorrectRound,
        recordMistake,
        advanceRound,
        resetSurvival
    }
}