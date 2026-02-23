import {ApiResult, MessageDto} from "@/lib/models";

export class ServerError extends Error {
    status: number;

    constructor(url: string, status: number, message?: string) {
        super(`Url: ${url}, ${message || `Server returned status ${status}`}`);
        this.name = 'ServerError';
        this.status = status;
    }
}

export class ChatbotRepository {
    private static async execute<T>({url, method, body, signal}: {
        url: string;
        method: 'GET' | 'POST';
        body?: object;
        signal?: AbortSignal;
    }): Promise<ApiResult<T>> {
        const result = await fetch(url, {
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body),
            method,
            signal
        });

        if(result.status !== 200){
            throw new ServerError(url, result.status);
        }

        const json = await result.json() as ApiResult<T>;

        if(!json.isSuccess)
            throw new ServerError(url,
                json.errors[0].errorType,
                json.errors[0].errorMessage);

        return json;
    }

    public static async initialMessage(
        signal: AbortSignal,
        message: string) {
        return this.execute<MessageDto>({
            url: 'http://localhost:8000/api/V1/ChatBot/InitialMessage',
            method: 'POST',
            body: {
                body: message
            },
            signal
        });
    }

    public static async listMessages(sessionId: string) {
        return this.execute<MessageDto[]>({
            url: 'http://localhost:8000/api/V1/ChatBot/ListMessages?sessionId=' + sessionId,
            method: 'GET'
        });
    }
}