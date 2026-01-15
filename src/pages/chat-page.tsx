import PreviewMessageState from "@/components/chat/PreviewStateHU";
import WelcomeChat from "@/components/chat/welcome-chat";
import type { CardResultItemProps } from "@/components/resultAgent/CardResult";
import { HUInspectorService } from "@/service/huInspector.service";
import { useHuStore } from "@/store/huinspector-store";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import ResultAgentPage from "./result-agent";

type AnalysisResult = {
    progress: string[];
    gaps: CardResultItemProps[];
    missingQuestions: CardResultItemProps[];
    risks: CardResultItemProps[];
    ambiguities: CardResultItemProps[];
    recommendations: CardResultItemProps[];
};

export default function ChatPage() {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [currentProgressIndex, setCurrentProgressIndex] = useState(0);
    const [, setShowResults] = useState(false);
    const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
    const { huState, setHUState } = useHuStore();

    const handleAnalyzeHU = async (huContent: string) => {

        try {

            // setIsAnalyzing(true);
            // setShowResults(false);
            // setCurrentProgressIndex(0);
            // setAnalysisData(null);
            setHUState("Loading")
            const result = await HUInspectorService.analyzeHU(huContent);
            console.log("Analyzing HU...", huContent);
            console.log("result analysis: ", result.progress);
            setAnalysisData(result);
            setTimeout(() => {
                setHUState("Success");
            }, 20000);
            toast.info("Funcionalidad en construcción...");
        } catch (error) {
            console.error("Error analyzing HU:", error);
            // setIsAnalyzing(false);
            setHUState("Error");
        }
    };

    useEffect(() => {
        if (analysisData && isAnalyzing) {
            if (currentProgressIndex < analysisData.progress.length) {
                const timer = setTimeout(() => {
                    setCurrentProgressIndex((prev) => prev + 1);
                }, 2000);
                return () => clearTimeout(timer);
            } else {
                const finalTimer = setTimeout(() => {
                    setIsAnalyzing(false);
                    setShowResults(true);
                }, 500);
                return () => clearTimeout(finalTimer);
            }
        }
    }, [analysisData, currentProgressIndex, isAnalyzing]);

    return (
        <div className="w-full h-full flex flex-col items-center justify-center px-4 max-w-4xl mx-auto">
            {
                huState === "Idle" && (
                    <WelcomeChat onSubmit={handleAnalyzeHU} />
                )
            }

            {
                huState === "Loading" && (
                    <PreviewMessageState
                        messageState={analysisData?.progress ?? ["Analizando HU..."]}
                    />
                )
            }

            {
                huState === "Success" && (
                    <ResultAgentPage title="Example title" items={analysisData} />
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