import type {
    DSModule,
    QuizChallenge,
    SimulatorResponse,
    TutorialResponse,
} from "../types/ds";

const API_BASE_URL =
    import.meta.env.VITE_BASE_URL?.replace(/\/$/,'') || 'http://127.0.0.1:5000/api';

class ApiError extends Error {
    status: number;

    constructor(status: number, message: string){
        super(message);
        this.name='ApiError';
        this.status = status;
    }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch (`${API_BASE_URL}${path}`, {
        headers: {
            'Content-Type':'application/json',
            ...(init?.headers ?? {}),
        },
        ...init,
    });

    if(!response.ok){
        const text = await response.text().catch(()=> '');
        throw new ApiError(
            response.status,
            text || `Request failed with status ${API_BASE_URL}${path}`,
        );
    }

    return (await response.json()) as T;
}

export const apiClient = {
    getTutorial(module: DSModule): Promise<TutorialResponse> {
        return request<TutorialResponse>(`/${module}/tutorial`);
    },

    runSimulator(
        module: DSModule,
        payload: {
            operation: string;
            values?: Array<number | string>
            target?: number | string;
            startNode?: string | number;
            structure?: unknown;
        },
    ): Promise<SimulatorResponse> {
        return request<SimulatorResponse>(`/${module}/simulate`, {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    },

    getQuizChallenge(module: DSModule, stage=1): Promise<QuizChallenge>{
        return request<QuizChallenge>(`/${module}/quiz?stage=${stage}`);
    },
};

export {ApiError}