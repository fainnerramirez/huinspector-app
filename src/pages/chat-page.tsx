import { IconButton } from "@/components/animate-ui/components/buttons/icon";
import PreviewMessageState from "@/components/chat/PreviewStateHU";
import WelcomeChat from "@/components/chat/welcome-chat";
import { HUInspectorService } from "@/service/huInspector.service";
import { useHuStore } from "@/store/huinspector-store";
import { ArrowLeft } from "lucide-react";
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
                    title: "Riesgos",
                    items: result.risks
                },
                {
                    title: "Preguntas claves",
                    items: result.missingQuestions
                },
                {
                    title: "Recomendaciones",
                    items: result.recommendations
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

    const handleReset = () => {
        setHUState("Idle");
        setProgress([]);
        setAnalysisData([]);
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
                huState === "Loading" && progress.length === 0 && (
                    <div className="flex items-center justify-center w-full h-full">
                        <WelcomeChat onSubmit={handleAnalyzeHU} />
                    </div>
                )
            }
            {
                huState === "Loading" && progress.length > 0 && (
                    <div className="flex items-center justify-center w-full h-full">
                        <PreviewMessageState
                            messageState={progress}
                        />
                    </div>
                )
            }
            {
                huState === "Error" && (
                    <div className="flex flex-col items-center justify-center w-full h-full gap-4">
                        <h3 className="text-2xl font-bold text-red-600">Upps! Ha ocurrido un error</h3>
                        <button
                            onClick={handleReset}
                            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                            Intentar de nuevo
                        </button>
                    </div>
                )
            }
            {
                huState === "Success" && (
                    <div className="w-full max-w-7xl mx-auto mt-5">
                        <IconButton
                            onClick={handleReset}
                            className="cursor-pointer"
                        >
                            <ArrowLeft />
                        </IconButton>
                        <ResultAgentPage data={analysisData} />
                    </div>
                )
            }
        </div>
    );
}