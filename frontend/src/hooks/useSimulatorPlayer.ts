import { useCallback, useEffect, useState } from 'react';
import type { TraceFrame } from '../types/ds';

export type PlaybackSpeed = 0.5 | 1 | 1.5 | 2 | 3;

export interface UseSimulatorPlayerResult {
  currentFrameIdx: number;
  currentFrame: TraceFrame | null;
  isPlaying: boolean;
  speed: PlaybackSpeed;
  totalFrames: number;
  /** Increments on user-initiated or playback-driven frame transitions (for SFX/animations). */
  actionSeq: number;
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

export function useSimulatorPlayer(frames: TraceFrame[]): UseSimulatorPlayerResult {
  const [currentFrameIdx, setCurrentFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [actionSeq, setActionSeq] = useState(0);

  const totalFrames = frames.length;

  useEffect(() => {
    setCurrentFrameIdx(0);
    setIsPlaying(false);
  }, [frames]);

  useEffect(() => {
    if (!isPlaying || totalFrames === 0) return;

    if (currentFrameIdx >= totalFrames - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setCurrentFrameIdx((prev) => Math.min(prev + 1, totalFrames - 1));
      setActionSeq((s) => s + 1);
    }, BASE_INTERVAL_MS / speed);

    return () => window.clearTimeout(timer);
  }, [isPlaying, speed, totalFrames, currentFrameIdx]);

  const play = useCallback(() => {
    if (totalFrames === 0) return;
    if (currentFrameIdx >= totalFrames - 1) {
      setCurrentFrameIdx(0);
    }
    setIsPlaying(true);
    setActionSeq((s) => s + 1);
  }, [currentFrameIdx, totalFrames]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    if (currentFrameIdx < totalFrames - 1) {
      setCurrentFrameIdx(currentFrameIdx + 1);
      setActionSeq((s) => s + 1);
    }
  }, [currentFrameIdx, totalFrames]);

  const stepBackward = useCallback(() => {
    setIsPlaying(false);
    if (currentFrameIdx > 0) {
      setCurrentFrameIdx(currentFrameIdx - 1);
      setActionSeq((s) => s + 1);
    }
  }, [currentFrameIdx]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentFrameIdx(0);
  }, []);

  const goToFrame = useCallback(
    (index: number) => {
      setIsPlaying(false);
      const next = Math.max(0, Math.min(index, Math.max(0, totalFrames - 1)));
      if (next !== currentFrameIdx) {
        setCurrentFrameIdx(next);
        setActionSeq((s) => s + 1);
      }
    },
    [currentFrameIdx, totalFrames],
  );

  return {
    currentFrameIdx,
    currentFrame: totalFrames > 0 ? frames[currentFrameIdx] ?? null : null,
    isPlaying,
    speed,
    totalFrames,
    actionSeq,
    play,
    pause,
    togglePlay,
    setSpeed,
    stepForward,
    stepBackward,
    reset,
    goToFrame,
  };
}