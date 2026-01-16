import { HUInspectorRepository } from "@/repository/huInspector.repository";

export class HUInspectorService {
    static async analyzeHU(huContent: string, signal?: AbortSignal) {
        return await HUInspectorRepository.analyzeHURun(huContent, signal);
    }
    static async generateContentHU(questionUser: string, resultAnalysis: string) {
        return await HUInspectorRepository.generateContentHu(questionUser, resultAnalysis);
    }
}