import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { NodeId, QuizChallenge } from '../types/ds';
import { playTone } from '../utils/sound';

export type QuizStatus = 'idle' | 'playing' | 'won' | 'lost';
export type QuizLossReason = 'timeout' | 'mistakes' | 'penaltyTimeout' | null;

export interface WrongClickDetail {
  kind: 'wrong' | 'alreadySelected';
  clickedId: NodeId;
  expectedId: NodeId | undefined;
  stepIndex: number;
  previousStepIndex?: number;
  mistakeCount: number;
  penaltySeconds: number;
  timestamp: number;
}

export interface UseQuizEngineOptions {
  maxMistakes?: number;
  penaltySeconds?: number;
  /** External pause override (e.g. Survival Game Over or review state). */
  paused?: boolean;
  /** How long the clicked node stays highlighted red on the canvas (ms). Default: 900ms. */
  wrongFlashMs?: number;
  /** Called only when a genuine wrong click incurs a mistake penalty. */
  onMistake?: (detail: WrongClickDetail) => void;
  /** Called whenever the user selects the correct next node. */
  onCorrectClick?: (nodeId: NodeId, stepIndex: number) => void;
  /** Called once when the challenge sequence is fully completed. */
  onWon?: (info: { challenge: QuizChallenge; timeLeft: number; mistakes: number }) => void;
  /** Called once when the challenge ends due to loss (timeout or mistakes). */
  onLost?: (info: { challenge: QuizChallenge; reason: Exclude<QuizLossReason, null> }) => void;
}

export interface UseQuizEngineResult {
  status: QuizStatus;
  lossReason: QuizLossReason;
  isPaused: boolean;
  timeLeft: number;
  timeLimit: number;
  selectedSequence: NodeId[];
  expectedSequence: NodeId[];
  wrongNodeId: NodeId | null;
  lastWrongClick: WrongClickDetail | null;
  mistakes: number;
  consecutiveCorrect: number;
  recoveredFromMistake: boolean;
  idleSeconds: number;
  start: () => void;
  reset: () => void;
  pause: () => void;
  resume: () => void;
  togglePause: () => void;
  touchActivity: () => void;
  handleNodeClick: (nodeId: NodeId) => boolean;
}

const DEFAULT_PENALTY_SECONDS = 3;
const DEFAULT_WRONG_FLASH_MS = 900;

export function useQuizEngine(
  challenge: QuizChallenge | null,
  options?: UseQuizEngineOptions,
): UseQuizEngineResult {
  const timeLimit = challenge?.timeLimitSeconds ?? 45;
  const expectedSequence = useMemo(
    () => challenge?.expectedSequence ?? [],
    [challenge?.expectedSequence],
  );
  const maxMistakes = options?.maxMistakes;
  const penaltySeconds = options?.penaltySeconds ?? DEFAULT_PENALTY_SECONDS;
  const externalPaused = options?.paused ?? false;
  const wrongFlashMs = options?.wrongFlashMs ?? DEFAULT_WRONG_FLASH_MS;

  const onMistakeRef = useRef(options?.onMistake);
  const onCorrectClickRef = useRef(options?.onCorrectClick);
  const onWonRef = useRef(options?.onWon);
  const onLostRef = useRef(options?.onLost);

  useEffect(() => {
    onMistakeRef.current = options?.onMistake;
    onCorrectClickRef.current = options?.onCorrectClick;
    onWonRef.current = options?.onWon;
    onLostRef.current = options?.onLost;
  }, [options?.onMistake, options?.onCorrectClick, options?.onWon, options?.onLost]);

  const challengeKey = challenge?.id ?? null;
  const [syncedChallengeKey, setSyncedChallengeKey] = useState<string | null>(challengeKey);
  const [status, setStatus] = useState<QuizStatus>(challenge ? 'playing' : 'idle');
  const [lossReason, setLossReason] = useState<QuizLossReason>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(timeLimit);
  const [selectedSequence, setSelectedSequence] = useState<NodeId[]>([]);
  const [wrongNodeId, setWrongNodeId] = useState<NodeId | null>(null);
  const [lastWrongClick, setLastWrongClick] = useState<WrongClickDetail | null>(null);
  const [mistakes, setMistakes] = useState<number>(0);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState<number>(0);
  const [recoveredFromMistake, setRecoveredFromMistake] = useState<boolean>(false);
  const [idleSeconds, setIdleSeconds] = useState<number>(0);

  // React 19 pattern: reset state cleanly when the challenge prop switches without effect cascades
  if (syncedChallengeKey !== challengeKey) {
    setSyncedChallengeKey(challengeKey);
    setStatus(challenge ? 'playing' : 'idle');
    setLossReason(null);
    setUserPaused(false);
    setTimeLeft(challenge?.timeLimitSeconds ?? 45);
    setSelectedSequence([]);
    setWrongNodeId(null);
    setLastWrongClick(null);
    setMistakes(0);
    setConsecutiveCorrect(0);
    setRecoveredFromMistake(false);
    setIdleSeconds(0);
  }

  const isPaused = userPaused || externalPaused;
  const wrongTimeoutRef = useRef<number | null>(null);
  const challengeRef = useRef(challenge);
  useEffect(() => {
    challengeRef.current = challenge;
  }, [challenge]);

  const clearWrongFlash = useCallback(() => {
    if (wrongTimeoutRef.current !== null) {
      window.clearTimeout(wrongTimeoutRef.current);
      wrongTimeoutRef.current = null;
    }
    setWrongNodeId(null);
  }, []);

  // Clear pending wrong-flash timer whenever challenge switches or unmounts
  useEffect(() => {
    return () => {
      if (wrongTimeoutRef.current !== null) {
        window.clearTimeout(wrongTimeoutRef.current);
        wrongTimeoutRef.current = null;
      }
    };
  }, [challengeKey]);

  // Countdown + inactivity tracker (freezes cleanly when paused or ended)
  useEffect(() => {
    if (status !== 'playing' || isPaused) return;

    const timer = window.setInterval(() => {
      setIdleSeconds((prev) => prev + 1);
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setLossReason('timeout');
          setStatus('lost');
          playTone(180, 0.35, 'sawtooth');
          if (challengeRef.current) {
            onLostRef.current?.({ challenge: challengeRef.current, reason: 'timeout' });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [status, isPaused]);

  useEffect(() => {
    if (status !== 'playing' || isPaused) return;
    if (timeLeft > 0 && timeLeft <= 3) {
      playTone(timeLeft === 1 ? 1046.5 : 880, 0.055, 'triangle', 0.045);
    }
  }, [status, isPaused, timeLeft]);

  const start = useCallback(() => {
    if (!challenge) return;
    clearWrongFlash();
    setStatus('playing');
    setLossReason(null);
    setUserPaused(false);
    setTimeLeft(challenge.timeLimitSeconds);
    setSelectedSequence([]);
    setLastWrongClick(null);
    setMistakes(0);
    setConsecutiveCorrect(0);
    setRecoveredFromMistake(false);
    setIdleSeconds(0);
  }, [challenge, clearWrongFlash]);

  const reset = useCallback(() => {
    clearWrongFlash();
    setStatus(challenge ? 'playing' : 'idle');
    setLossReason(null);
    setUserPaused(false);
    setTimeLeft(challenge?.timeLimitSeconds ?? 45);
    setSelectedSequence([]);
    setLastWrongClick(null);
    setMistakes(0);
    setConsecutiveCorrect(0);
    setRecoveredFromMistake(false);
    setIdleSeconds(0);
  }, [challenge, clearWrongFlash]);

  const pause = useCallback(() => {
    if (status === 'playing') setUserPaused(true);
  }, [status]);

  const resume = useCallback(() => {
    setUserPaused(false);
    setIdleSeconds(0);
  }, []);

  const togglePause = useCallback(() => {
    if (status !== 'playing') return;
    setUserPaused((prev) => {
      if (prev) setIdleSeconds(0);
      return !prev;
    });
  }, [status]);

  const touchActivity = useCallback(() => {
    setIdleSeconds(0);
  }, []);

  const handleNodeClick = useCallback(
    (nodeId: NodeId): boolean => {
      if (status !== 'playing' || isPaused || !challenge) return false;
      setIdleSeconds(0);

      const nextIndex = selectedSequence.length;
      const expectedId = expectedSequence[nextIndex];

      // Correct click!
      if (String(nodeId) === String(expectedId)) {
        const updated = [...selectedSequence, nodeId];
        const hadRecentMistake = lastWrongClick !== null || (mistakes > 0 && consecutiveCorrect === 0);

        setSelectedSequence(updated);
        clearWrongFlash();
        setLastWrongClick(null);
        setConsecutiveCorrect((prev) => prev + 1);
        setRecoveredFromMistake(hadRecentMistake);

        playTone(520 + nextIndex * 45, 0.12, 'triangle');
        onCorrectClickRef.current?.(nodeId, nextIndex);

        if (updated.length >= expectedSequence.length) {
          setStatus('won');
          playTone(784, 0.2, 'sine');
          playTone(1046.5, 0.25, 'sine', 0.08, 0.12);
          onWonRef.current?.({ challenge, timeLeft, mistakes });
        }
        return true;
      }

      // Friendly protection: clicking an already-selected node does NOT unfairly burn a heart or time
      const previousStepIndex = selectedSequence.findIndex((id) => String(id) === String(nodeId));
      const remainingExpectedHasNode = expectedSequence
        .slice(nextIndex)
        .some((id) => String(id) === String(nodeId));

      if (previousStepIndex !== -1 && !remainingExpectedHasNode) {
        playTone(330, 0.1, 'sine', 0.05);
        setLastWrongClick({
          kind: 'alreadySelected',
          clickedId: nodeId,
          expectedId,
          stepIndex: nextIndex,
          previousStepIndex,
          mistakeCount: mistakes,
          penaltySeconds: 0,
          timestamp: Date.now(),
        });
        return true;
      }

      // Genuine mistake
      const nextMistakes = mistakes + 1;
      const detail: WrongClickDetail = {
        kind: 'wrong',
        clickedId: nodeId,
        expectedId,
        stepIndex: nextIndex,
        mistakeCount: nextMistakes,
        penaltySeconds,
        timestamp: Date.now(),
      };

      setMistakes(nextMistakes);
      setConsecutiveCorrect(0);
      setRecoveredFromMistake(false);
      setWrongNodeId(nodeId);
      setLastWrongClick(detail);
      playTone(190, 0.18, 'sawtooth');

      if (wrongTimeoutRef.current !== null) {
        window.clearTimeout(wrongTimeoutRef.current);
      }
      wrongTimeoutRef.current = window.setTimeout(() => {
        setWrongNodeId(null);
        wrongTimeoutRef.current = null;
      }, wrongFlashMs);

      onMistakeRef.current?.(detail);

      const outOfHearts = maxMistakes !== undefined && nextMistakes >= maxMistakes;
      const nextTime = Math.max(0, timeLeft - penaltySeconds);
      setTimeLeft(nextTime);

      if (outOfHearts) {
        setLossReason('mistakes');
        setStatus('lost');
        playTone(180, 0.35, 'sawtooth', 0.08, 0.14);
        onLostRef.current?.({ challenge, reason: 'mistakes' });
      } else if (nextTime === 0) {
        setLossReason('penaltyTimeout');
        setStatus('lost');
        onLostRef.current?.({ challenge, reason: 'penaltyTimeout' });
      }

      return false;
    },
    [
      status,
      isPaused,
      challenge,
      selectedSequence,
      expectedSequence,
      lastWrongClick,
      mistakes,
      consecutiveCorrect,
      clearWrongFlash,
      penaltySeconds,
      wrongFlashMs,
      maxMistakes,
      timeLeft,
    ],
  );

  return {
    status,
    lossReason,
    isPaused,
    timeLeft,
    timeLimit,
    selectedSequence,
    expectedSequence,
    wrongNodeId,
    lastWrongClick,
    mistakes,
    consecutiveCorrect,
    recoveredFromMistake,
    idleSeconds,
    start,
    reset,
    pause,
    resume,
    togglePause,
    touchActivity,
    handleNodeClick,
  };
}