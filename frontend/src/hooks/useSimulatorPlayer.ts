import { use, useCallback, useEffect, useState } from "react";
import type {TraceFrame} from "../types/ds";

export type PlaybackSpeed = 0.5 | 1 | 1.5 | 2 | 3;


export interface UseSimulatorPlayerResult {
    currentFrameIdx: number;
    currentFrame: TraceFrame | null;
    isPlaying: boolean;
    speed: PlaybackSpeed;
    totalFrames: number;
    play: () => void;
    pause: () => void;
    togglePlay: () => void;
    setSpeed: (speed: PlaybackSpeed) => void;
    stepForward: () => void;
    stepBackward: () => void;
    reset: () => void;
    goToFrame: (index: number) => void;
}

const BASE_INTERVAL_MS = 850;

export function UseSimulatorPlayer(frames: TraceFrame[]): UseSimulatorPlayerResult {
    const [ currentFrameIdx, setCurrentFrameIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState<PlaybackSpeed>(1);

    const totalFrames = frames.length;

    useEffect(() => {
        setCurrentFrameIdx(0);
        setIsPlaying(false);
    }, [frames]);


    useEffect(() => {
        if (!isPlaying || totalFrames === 0) return;

        if (currentFrameIdx >= totalFrames - 1){
            setIsPlaying(false);
            return;
        }

        const interval = window.setInterval(() => {
            setCurrentFrameIdx((prev) => {
                if (prev >= totalFrames - 1){
                    setIsPlaying(false);
                    return prev; 
                }
                return prev + 1;
            });
        }, BASE_INTERVAL_MS / speed);

        return () => window.clearInterval(interval);
    }, [isPlaying, speed, totalFrames, currentFrameIdx]);
    

    const play = useCallback(() => {
        if(totalFrames === 0) return;
        if (currentFrameIdx >= totalFrames - 1){
            setCurrentFrameIdx(0);
        }
        setIsPlaying(true);
    }, [currentFrameIdx, totalFrames]);

    const pause = useCallback(() => {
        setIsPlaying(false);
    }, []);

    const togglePlay = useCallback(() => {
        if(isPlaying){
            pause();
        } else {
            play();
        }
    }, [isPlaying, pause, play])

    const stepForward = useCallback(() => {
        setIsPlaying(false);
        setCurrentFrameIdx((prev) => Math.min(prev + 1, Math.max(0, totalFrames - 1)));
    }, [totalFrames]);

    const stepBackward = useCallback(() => {
        setIsPlaying(false);
        setCurrentFrameIdx((prev) => Math.max(prev - 1, 0));
    }, []);

    const goToFrame = useCallback(() => {
        (index: number) => {
            setIsPlaying(false);
            setCurrentFrameIdx(Math.max(0, Math.min(index, Math.max(0, totalFrames - 1))));
        }
    }, [totalFrames],); 

    const reset = useCallback(() => {
        setIsPlaying(false);
        setCurrentFrameIdx(0)
    }, []);


    return {
        currentFrameIdx,
        currentFrame: totalFrames > 0 ? frames[currentFrameIdx] ?? null: null,
        isPlaying,
        speed,
        totalFrames,
        play,
        pause,
        togglePlay,
        setSpeed,
        stepBackward,
        stepForward,
        reset,
        goToFrame
    }
}