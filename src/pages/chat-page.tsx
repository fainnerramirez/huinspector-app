import PreviewMessageState from "@/components/chat/PreviewStateHU";
import WelcomeChat from "@/components/chat/welcome-chat";
import { HUInspectorService } from "@/service/huInspector.service";
import { useHuStore } from "@/store/huinspector-store";
import { useState } from "react";
import ResultAgentPage, { type dataResultAgent } from "./result-agent";

export default function ChatPage() {

    const [progress, setProgress] = useState<string[]>([])
    const [analysisData, setAnalysisData] = useState<dataResultAgent[]>([]);
    const { huState, setHUState } = useHuStore();

    const handleAnalyzeHU = async (huContent: string) => {

        try {

            setHUState("Loading")
            const result = await HUInspectorService.analyzeHU(huContent);
            console.log("result analysis: ", result);
            setProgress(result.progress);

            const data: dataResultAgent[] = [
                {
                    title: "Vacios",
                    items: result.gaps
                },
                {
                    title: "Ambiguedades",
                    items: result.ambiguities
                },
                {
                    title: "Recomendaciones",
                    items: result.recommendations
                },
                {
                    title: "Riesgos",
                    items: result.risks
                },
                {
                    title: "Preguntas claves",
                    items: result.missingQuestions
                }
            ]

            const totalTimeMs = (result.progress.length * 3000) + 5000;
            await new Promise(resolve => setTimeout(resolve, totalTimeMs));

            setAnalysisData(data);
            setHUState("Success");
        } catch (error) {
            console.error("Error analyzing HU:", error);
            setHUState("Error");
        }
    };

    return (
        <div className="w-full h-full flex flex-col items-start justify-start px-4">
            {
                huState === "Idle" && (
                    <div className="flex items-center justify-center w-full h-full">
                        <WelcomeChat onSubmit={handleAnalyzeHU} />
                    </div>
                )
            }
            {
                huState === "Loading" && (
                    <div className="flex items-center justify-center w-full h-full">
                        <PreviewMessageState
                            messageState={progress.length ? progress : ["Analizando HU..."]}
                        />
                    </div>
                )
            }
            {
                huState === "Success" && (
                    <ResultAgentPage data={analysisData} />
                )
            }
            {
                huState === "Error" && (
                    <div className="text-xl flex justify-center items-center text-red-200 p-4">
                        <h3 className="text-red-600">Upps! Ha ocurrido un error</h3>
                    </div>
                )
            }
        </div>
    );
}