import { z } from 'zod';

const itemSchema = z.object({
    content: z
        .string()
        .describe("Descripción detallada del hallazgo, observación o comentario identificado durante el análisis de la HU."),
    category: z
        .enum(["data", "ux", "technique"])
        .describe("Categoría del hallazgo según su naturaleza: datos, experiencia de usuario (UX) o aspecto técnico."),
    priority: z
        .enum(["high", "medium", "low"])
        .describe("Nivel de prioridad del hallazgo, indicando su impacto o urgencia: alto, medio o bajo.")
});

const HUAnalysisSchema = z.object({
    progress: z
        .array(z.string())
        .describe(
            "Mensajes predefinidos que el agente muestra al usuario para comunicar el progreso del análisis de la HU. " +
            "Son frases informativas relacionadas con la HU que se está evaluando."
        ),
    gaps: z
        .array(itemSchema)
        .describe("Vacíos o elementos faltantes en la HU que requieren definición o mayor detalle."),
    missingQuestions: z
        .array(itemSchema)
        .describe("Preguntas que deben resolverse para aclarar requisitos, reglas de negocio o comportamientos esperados."),
    risks: z
        .array(itemSchema)
        .describe("Riesgos identificados que pueden afectar la implementación, calidad o alcance de la HU."),
    ambiguities: z
        .array(itemSchema)
        .describe("Puntos ambiguos o poco claros en la HU que pueden dar lugar a interpretaciones incorrectas."),
    recommendations: z
        .array(itemSchema)
        .describe("Sugerencias o acciones recomendadas para mejorar la claridad, calidad o viabilidad de la HU.")
});

export { HUAnalysisSchema };

