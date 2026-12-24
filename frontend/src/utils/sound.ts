import { useSyncExternalStore } from "react";
import type { TraceFrame } from "../types/ds";

const SOUND_STORAGE_KEY = 'cactnodeSoundV1';

let soundEnabled = readInitialSoundSetting();
const listeners = new Set<() => void>();
let sharedAudioCtx: AudioContext | null = null;

function readInitialSoundSetting(): boolean {
    try {
        const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
        return raw == null ? true : raw === 'true';
    } catch {
        return true;
    }
}

function getAudioContext(): AudioContext | null {
    try {
        const AudioCtx = window.AudioContext ||
        (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext
        if (!AudioCtx) return null;
        if (!sharedAudioCtx || sharedAudioCtx.state === 'closed'){
            sharedAudioCtx = new AudioCtx();
        }
        if (sharedAudioCtx.state === 'suspended'){
            void sharedAudioCtx.resume().catch(() => {});
        }
        return sharedAudioCtx;
    } catch {
        return null;
    }
}


export function isSoundEnabled(): boolean {
    return soundEnabled;
}

export function setSoundEnabled(next: boolean): void {
    if (soundEnabled === next) return;
    soundEnabled = next;
    try{ 
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
    } catch {
        // Ignore storage errors
    }
    for (const listener of listeners){
        listener();
    }
}

export function toggleSoundEnabled(): void {
   setSoundEnabled(!soundEnabled);
}

export function useSoundEnabled(): [boolean, () => void]{
    const enabled = useSyncExternalStore(
        (listener) => {
            listeners.add(listener);
            return  () => listeners.delete(listener);
        },
        () => soundEnabled,
        () => true,
    );
    return [enabled, toggleSoundEnabled];
}

export function playTone(
    frequency: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delaySeconds = 0,
): void {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try{
        const startAt = ctx.currentTime + delaySeconds;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(frequency, startAt);

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(volume, startAt + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0008, startAt + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startAt);
        osc.stop(startAt  + duration + 0.02);
    } catch {
        // Ignore audio errors when autoplay is blocked
    }
}


function playGlideTone(
    startFreq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    volume = 0.07,
): void {
    if(!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try{
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(startFreq, now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);


        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.02);
    } catch {
         // Ignore audio errors when autoplay is blocked
    }
}

const PENTATONIC_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export function playSimulatorStepSound(
    frame: TraceFrame,
    frameIndex: number,
    isFinal: boolean,
): void {
    if (!soundEnabled) return;

    const action = frame.action ?? '';
    const outputLen = frame.output?.length ?? 0;
    const noteIdx = Math.max(0, (outputLen > 0 ? outputLen - 1 : frameIndex)) % PENTATONIC_SCALE.length;
    const visitFreq = PENTATONIC_SCALE[noteIdx];

    switch(action){
        case 'stepLeft':
            playGlideTone(440, 349.23, 0.1, 'triangle', 0.06);
            break;
        case 'stepRight':
            playGlideTone(440, 523.25, 0.1, 'triangle', 0.06);
            break;
        case 'visit':
            playTone(visitFreq, 0.16, 'sine', 0.075);
            playTone(visitFreq * 1.5, 0.11, 'sine', 0.025, 0.03);
            break;
        case 'found':
            playTone(587.33, 0.14, 'sine', 0.08);
            playTone(880.0, 0.22, 'sine', 0.08, 0.07);
            break;
        case 'insertLeft':
        case 'insertRight':
        case 'insertRoot':
            playTone(523.25, 0.12, 'triangle', 0.075);
            playTone(783.99, 0.18, 'sine', 0.07, 0.06);
            break;
        
        case 'enqueue':
        case 'enqueueLeft':
        case 'enqueueRight':
            playGlideTone(415, 552.37, 0.11, 'sine', 0.075);
            break;
        
        case 'pop':
        case 'dequeue':
            playGlideTone(415, 587.33, 0.1, 'sine', 0.065);
            break;
        
        case 'push':
            playGlideTone(370, 554.37, 0.11, 'sine', 0.075);
            break;
        
        case 'pop':
        case 'dequeue':
            playGlideTone(554.37, 329.63, 0.13, 'triangle', 0.07);
            break;
        
        case 'notFound':
        case 'duplicate':
        case 'dequeueEmpty':
            playGlideTone(220, 155, 0.14, 'sawtooth', 0.045);
            break;

        default:
            playTone(visitFreq, 0.11, 'sine', 0.06);
            break;
    }

    if(
        isFinal &&
        action !== 'notFound' &&
        action !== 'popEmpty' &&
        action !== 'dequeueEmpty'
    ){
        playTone(1046.5, 0.22, 'sine', 0.05, 0.12);
    }
}
