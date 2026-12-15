import { useCallback, useEffect, useRef, useState } from "react";
import type { NodeId, QuizChallenge } from "../types/ds";

export type QuizStatus = 'idle' | 'playing' | 'won' | 'lost';

export interface UseQuizEngineResult {
    status: QuizStatus;
    timeLeft: number;
    timeLimit: number;
    selectedSequence: NodeId[];
    expectedSequence: NodeId[];
    wrongNodeId: NodeId | null;
    mistakes: number;
    start: () => void;
    reset: () => void;
    handleNodeClick: (nodeId: NodeId) => boolean;
}

const PENALTY_SECONDS = 3;

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine'): void {
    try {
        const AudioCtx = 
            window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;

        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(frequency, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch{
        // Ignore audio errors when autoplay is blocked
    }
}

export function UseQuizEngine(challenge: QuizChallenge | null): UseQuizEngineResult {
    const timeLimit = challenge?.timeLimitSeconds ?? 45;
    const expectedSequence = challenge?.expectedSequence ?? [];

    const [status, setStatus] = useState<QuizStatus>('idle');
    const [timeLeft, setTimeLeft] = useState<number>(timeLimit);
    const [selectedSequence, setSelectedSequence] = useState<NodeId[]>([]);
    const [wrongNodeId, setWrongNodeId] = useState<NodeId | null>(null);
    const [mistakes, setMistakes] = useState<number>(0);

    const wrongTimeoutRef = useRef<number | null>(null);

    useEffect(() =>{
        setStatus(challenge ? 'playing' : 'idle');
        setTimeLeft(challenge?.timeLimitSeconds ?? 45);
        setSelectedSequence([]);
        setWrongNodeId(null);
        setMistakes(0);
    }, [challenge]);

    useEffect(() => {
        if (status !== 'playing') return;

        const timer = window.setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    setStatus('lost');
                    playTone(180, 0.35, 'sawtooth');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => window.clearInterval(timer);
    }, [status]);

    useEffect(() => {
        return() => {
            if (wrongTimeoutRef.current !== null){
                window.clearTimeout(wrongTimeoutRef.current);
            }
        };
    }, []);

    const start = useCallback(() => {
        if (!challenge) return;
        setStatus('playing');
        setTimeLeft(challenge.timeLimitSeconds);
        setSelectedSequence([]);
        setWrongNodeId(null);
        setMistakes(0);
    }, [challenge]);

    const reset = useCallback(() => {
        setStatus(challenge ? 'playing' : 'idle');
        setTimeLeft(challenge?.timeLimitSeconds ?? 45);
        setSelectedSequence([]);
        setWrongNodeId(null);
        setMistakes(0);
    }, [challenge]);

    const handleNodeClick = useCallback(
        (nodeId: NodeId): boolean => {
            if (status !== 'playing' || !challenge) return false;

            const nextIndex = selectedSequence.length;
            const expectedId = expectedSequence[nextIndex];

            if (String(nodeId) === String(expectedId)) {
                const updated = [...selectedSequence, nodeId];
                setSelectedSequence(updated);
                setWrongNodeId(null);
                playTone(520 + nextIndex * 45, 0.12, 'triangle');

                if(updated.length >= expectedSequence.length) {
                    setStatus('won');
                    playTone(784, 0.25, 'sine');
                }
                return true;
            }

            setMistakes((prev) => prev + 1);
            setWrongNodeId(nodeId);
            playTone(190, 0.18, 'sawtooth');

            if (wrongTimeoutRef.current !== null){
                window.clearTimeout(wrongTimeoutRef.current);
            }
            wrongTimeoutRef.current = window.setTimeout(() => {
                setWrongNodeId(null);
            }, 450);

            setTimeLeft((prev) =>{
                const nextTime = Math.max(0, prev - PENALTY_SECONDS);
                if (nextTime === 0){
                    setStatus('lost');
                }
                return nextTime;
            });

            return false;
        },
        [status, challenge, selectedSequence, expectedSequence],
    );

    return {
        status,
        timeLeft,
        timeLimit,
        selectedSequence,
        expectedSequence,
        wrongNodeId,
        mistakes,
        start,
        reset,
        handleNodeClick

    }
}