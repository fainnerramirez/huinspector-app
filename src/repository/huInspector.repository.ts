import { HUAnalysisSchema } from '@/schemas/huinspect.schema';
import { AGENT_NAME, getSystemPrompt, getSystemPromptHUGeneration, INSTRUCTIONS_MODEL, INSTRUCTIONS_MODEL_HU, MODEL, MODEL_HU } from '@/utils/constants';
import { Agent, run, setDefaultOpenAIClient } from '@openai/agents';
import OpenAI from "openai";
import type z from 'zod';

export type HUAnalysisResult = z.infer<typeof HUAnalysisSchema>;

export class HUInspectorRepository {
    private static apiKey: string = import.meta.env.VITE_API_KEY_OPENAI;
    private static openAi: OpenAI | null = null;
    private static agent: Agent<unknown, typeof HUAnalysisSchema> | null = null;
    private static agentHU: Agent | null = null;

    private static initialize() {

        if (!this.apiKey || this.apiKey.trim() === '') {
            console.error('❌ API Key no encontrada. Asegúrate de tener VITE_API_KEY_OPENAI en tu archivo .env y reinicia el servidor.');
            throw new Error('API Key no configurada');
        }

        if (!this.openAi) {
            const config = { apiKey: this.apiKey, dangerouslyAllowBrowser: true };
            this.openAi = new OpenAI(config);
            setDefaultOpenAIClient(this.openAi);
        }

        if (!this.agent) {
            this.agent = new Agent({
                name: AGENT_NAME,
                instructions: INSTRUCTIONS_MODEL,
                model: MODEL,
                outputType: HUAnalysisSchema
            });
        }

        if (!this.agentHU) {
            this.agentHU = new Agent({
                name: AGENT_NAME,
                instructions: INSTRUCTIONS_MODEL_HU,
                model: MODEL_HU,
            });
        }
    }

    static async analyzeHURun(huContent: string, signal?: AbortSignal): Promise<HUAnalysisResult> {

        this.initialize();

        try {

            if (huContent.trim().length === 0) throw new Error('El contenido de la HU está vacío.');
            console.log("Iniciando análisis de HU...");
            const prompt = getSystemPrompt(huContent);
            const result = await run(this.agent!, prompt, { signal });
            return result.finalOutput as HUAnalysisResult;

        } catch (error) {
            console.error('Error analyzing HU:', error);
            return {
                progress: [],
                gaps: [],
                missingQuestions: [],
                risks: [],
                ambiguities: [],
                recommendations: []
            };
        }
    }

    static async generateContentHu(questionUser: string, resultAnalysis: string, huContent: string): Promise<string> {
        this.initialize();

        try {

            if (questionUser.trim().length === 0) throw new Error('El contenido de la HU está vacío.');
            if (resultAnalysis.trim().length === 0) throw new Error('El análisis de la HU está vacío.');
            console.log("Iniciando generación de contenido para HU...");
            const prompt = getSystemPromptHUGeneration(questionUser, resultAnalysis, huContent);
            const response = await run(this.agentHU!, prompt);
            const generatedContent = response.finalOutput ?? "No hubo respuesta del agente.";
            return generatedContent;
        } catch (error) {
            console.error('Error generating content for HU:', error);
            return 'No se pudo generar contenido para la Historia de Usuario proporcionada.';
        }
    }
} 