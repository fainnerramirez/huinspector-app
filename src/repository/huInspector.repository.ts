import { HUAnalysisSchema } from '@/schemas/huinspect.schema';
import { getSystemPrompt, getSystemPromptHUGeneration, INSTRUCTIONS_MODEL_HU, PROMPT_INSTRUCTIONS } from '@/utils/constants';
import { GenerateContentResponse, GoogleGenAI } from "@google/genai";
import type z from 'zod';
import { zodToJsonSchema } from "zod-to-json-schema";
export type HUAnalysisResult = z.infer<typeof HUAnalysisSchema>;

export class HUInspectorRepository {
    private static apiKey: string = import.meta.env.VITE_API_KEY_GEMINI;
    private static agent: GoogleGenAI | null = null;

    private static initialize() {

        if (!this.apiKey || this.apiKey.trim() === '') {
            console.error('❌ API Key no encontrada. Asegúrate de tener VITE_API_KEY_OPENAI en tu archivo .env y reinicia el servidor.');
            throw new Error('API Key no configurada');
        }
        if (!this.agent) {
            this.agent = new GoogleGenAI({ apiKey: HUInspectorRepository.apiKey });
        }
    }

    private static async generateContent(prompt: string, jsonResponse: boolean = true, signal?: AbortSignal): Promise<GenerateContentResponse> {
        const config = jsonResponse
            ? {
                responseMimeType: "application/json",
                responseJsonSchema: zodToJsonSchema(HUAnalysisSchema),
                systemInstruction: PROMPT_INSTRUCTIONS,
                signal
            }
            : {
                systemInstruction: INSTRUCTIONS_MODEL_HU,
                signal
            };

        const modelResponse = await this.agent!.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config
        });
        return modelResponse
    }


    static async analyzeHURun(huContent: string, signal?: AbortSignal): Promise<HUAnalysisResult> {

        this.initialize();

        try {

            if (huContent.trim().length === 0) throw new Error('El contenido de la HU está vacío.');
            console.log("Iniciando análisis de HU...");
            const prompt = getSystemPrompt(huContent);
            const Modelresponse = await HUInspectorRepository.generateContent(prompt, true, signal)
            const result = HUAnalysisSchema.parse(JSON.parse(Modelresponse.text!));
            return result as HUAnalysisResult;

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
            const ModelResponse = await HUInspectorRepository.generateContent(prompt, false);
            const generatedContent = ModelResponse.text ?? "No hubo respuesta del agente.";
            return generatedContent;
        } catch (error) {
            console.error('Error generating content for HU:', error);
            return 'No se pudo generar contenido para la Historia de Usuario proporcionada.';
        }
    }
} 