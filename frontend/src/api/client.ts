import type {
  DSModule,
  QuizChallenge,
  SimulatorResponse,
  TutorialResponse,
} from '../types/ds';
import { resolveModule } from '../utils/moduleMeta';
import {
  adaptChallenge,
  adaptSimulation,
  adaptTutorial,
  type RawChallenge,
  type RawSimulatorResponse,
  type RawTutorialResponse,
} from './adapter';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || 'http://127.0.0.1:5000/api';

class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    });
  } catch {
    throw new ApiError(
      0,
      `Cannot reach the API at ${API_BASE_URL}. Make sure the Flask backend is running (python -m backend.app).`,
    );
  }

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    let message = text || `Request failed with status ${response.status}`;
    try {
      const parsed = JSON.parse(text) as { error?: string };
      if (parsed.error) message = parsed.error;
    } catch {
      // Non-JSON error body; keep raw text
    }
    throw new ApiError(response.status, message);
  }

  return (await response.json()) as T;
}

export interface SimulationPayload {
  /** Operation / mode, e.g. "inorder", "search", "stack", "bfs". */
  operation: string;
  values?: Array<number | string>;
  target?: number | string;
  startNode?: string | number;
  seed?: number;
  stage?: number;
}

function apiModule(module: DSModule): 'trees' | 'linear' | 'graphs' {
  if (module === 'stack' || module === 'queue' || module === 'linear') return 'linear';
  if (module === 'graphs') return 'graphs';
  return 'trees';
}

function linearOperations(
  module: 'stack' | 'queue',
  operation: string,
  values: Array<number | string>,
) {
  const add = module === 'stack' ? 'push' : 'enqueue';
  const remove = module === 'stack' ? 'pop' : 'dequeue';
  const ops: Array<{ op: string; val: number | string | null }> = values.map((val) => ({
    op: add,
    val,
  }));
  if (operation !== add) {
    ops.push({ op: remove, val: null }, { op: remove, val: null });
  }
  return ops;
}

export const apiClient = {
  async getTutorial(module: DSModule): Promise<TutorialResponse> {
    const raw = await request<RawTutorialResponse>(`/tutorials/${apiModule(module)}`);
    return adaptTutorial(module, `${resolveModule(module).title} Tutorial`, raw);
  },

  async runSimulation(module: DSModule, payload: SimulationPayload): Promise<SimulatorResponse> {
    const targetModule = apiModule(module);
    const body: Record<string, unknown> = {
      operation: payload.operation,
      mode: payload.operation,
      traversal: payload.operation,
      values: payload.values,
      target: payload.target,
      start: payload.startNode,
      seed: payload.seed,
      stage: payload.stage,
    };
    if (module === 'stack' || module === 'queue') {
      body.mode = module;
      body.operations = linearOperations(module, payload.operation, payload.values ?? []);
    }
    const raw = await request<RawSimulatorResponse>(`/simulator/${targetModule}/trace`, {
      method: 'POST',
      body: JSON.stringify(body),
    });
    return adaptSimulation(targetModule, raw);
  },

  async getQuizChallenge(module: DSModule, stage = 1, mode?: string): Promise<QuizChallenge> {
    const targetModule = apiModule(module);
    const params = new URLSearchParams({ stage: String(stage) });
    const effectiveMode = mode ?? (module === 'stack' || module === 'queue' ? module : undefined);
    if (effectiveMode) params.set('mode', effectiveMode);
    const raw = await request<RawChallenge>(`/quiz/${targetModule}/challenge?${params.toString()}`);
    return adaptChallenge(targetModule, raw);
  },

  async getSurvivalRound(module: DSModule | 'all', stage = 1): Promise<QuizChallenge> {
    const targetModule = module === 'all' ? 'all' : apiModule(module);
    const raw = await request<RawChallenge>(`/game/${targetModule}/round?stage=${stage}`);
    return adaptChallenge(targetModule === 'all' ? 'trees' : targetModule, raw);
  },
};

export { ApiError };