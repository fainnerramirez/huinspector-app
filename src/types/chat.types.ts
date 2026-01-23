import type { dataResultAgent } from "@/pages/result-agent";

export interface ChatHU {
    id: string;
    name: string;
    huContent: string;
    analysisData: dataResultAgent[];
    timestamp: Date;
    userId?: string;
}

export interface ChatSearchResult {
    id: string;
    name: string;
    timestamp: Date;
    preview: string;
}
