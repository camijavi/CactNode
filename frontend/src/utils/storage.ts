import type { DSModule } from "../types/ds";

export interface ModuleProgress {
    maxStage: number;
    highScore: number;
    completedTutorials: string[];
    xp: number;
    level: number;
}

export interface UserProgressState {
    dailyStreak: number;
    lastActiveDate: string | null;
    modules: Record<DSModule, ModuleProgress>;
}

const STORAGE_KEY = 'cactnode_progress_v1';

const defaultModuleProgress = (): ModuleProgress => ({
    maxStage: 1,
    highScore: 0,
    completedTutorials: [],
    xp: 0,
    level: 1,
});

const defaultState = (): UserProgressState => ({
    dailyStreak: 0,
    lastActiveDate: null,
    modules: {
        trees: defaultModuleProgress(),
        graphs: defaultModuleProgress(),
        linkedLists: defaultModuleProgress(),
    },
});


function getTodayDateString(): string {
    return new Date().toISOString().slice(0,10);
}

export function calculateLevel(xp: number): number {
    return Math.floor(xp / 250) + 1;
}

export function loadProgress(): UserProgressState{
    try{
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultState();
        const parsed = JSON.parse(raw) as Partial<UserProgressState>;
        const base = defaultState();
        return {
            dailyStreak: parsed.dailyStreak ?? base.dailyStreak,
            lastActiveDate: parsed.lastActiveDate ?? base.lastActiveDate,
            modules: {
                trees: {...base.modules.trees, ...(parsed.modules?.trees ?? {})},
                graphs: {...base.modules.graphs, ...(parsed.modules?.graphs ?? {})},
                linkedLists: {
                    ...base.modules.linkedLists,
                    ...(parsed.modules?.linkedLists ?? {}),
                },
            },
        };
    } catch {
        return defaultState();
    }
}

export function saveProgress(state: UserProgressState): void {
    try{
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
        // ignore storage quota errors xd
    }
}

export function touchDailyStreak(state: UserProgressState): UserProgressState {
    const today = getTodayDateString();
    if (state.lastActiveDate === today) {
        return state;
    }

    let nextStreak = 1;
    if (state.lastActiveDate) {
        const prev = new Date(state.lastActiveDate);
        const curr = new Date(today);
        const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1){
            nextStreak = state.dailyStreak + 1;
        }
    }

    const updated: UserProgressState = {
        ...state,
        dailyStreak: nextStreak,
        lastActiveDate: today,
    };
    saveProgress(updated);
    return updated;
}

export function recordModuleResult(module: DSModule, options: {stage?: number; score?: number; xpEarned?: number; tutorialId?: string},): UserProgressState{
    const current = touchDailyStreak(loadProgress());
    const mod = current.modules[module];

    const nextXp = mod.xp + (options.xpEarned ?? 0);
    const completedTutorials =
        options.tutorialId && !mod.completedTutorials.includes(options.tutorialId)
        ? [...mod.completedTutorials, options.tutorialId]
        : mod.completedTutorials;
    
    const updated: UserProgressState = {
        ...current,
        modules: {
            ...current.modules,
            [module]: {
                maxStage: Math.max(mod.maxStage, options.stage ?? mod.maxStage),
                highScore: Math.max(mod.highScore, options.score ?? mod.highScore),
                completedTutorials,
                xp: nextXp,
                level: calculateLevel(nextXp),
            },
        },
    };

    saveProgress(updated);
    return updated;
}