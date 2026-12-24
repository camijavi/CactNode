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

