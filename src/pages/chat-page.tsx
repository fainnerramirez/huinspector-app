import { IconButton } from "@/components/animate-ui/components/buttons/icon";
import PreviewMessageState from "@/components/chat/PreviewStateHU";
import WelcomeChat from "@/components/chat/welcome-chat";
import { ChatRepository } from "@/repository/chat.repository";
import { HUInspectorService } from "@/service/huInspector.service";
import { useChatHistoryStore } from "@/store/chat-history-store";
import { useHuStore } from "@/store/huinspector-store";
import type { ChatHU } from "@/types/chat.types";
import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ResultAgentPage, { type dataResultAgent } from "./result-agent";

export default function ChatPage() {

    const [progress, setProgress] = useState<string[]>([]);
    const [analysisData, setAnalysisData] = useState<dataResultAgent[]>([]);
    const [abortController, setAbortController] = useState<AbortController | null>(null);
    const isCancelledRef = useRef(false);
    const { huState, setHUState, currentChat, setCurrentChat, setCurrentChatId } = useHuStore();
    const huContentUserRef = useRef<string>("");
    const { triggerRefresh } = useChatHistoryStore();

    // Efecto para cargar el chat seleccionado desde el store
    useEffect(() => {
        if (currentChat && huState === "Success") {
            setAnalysisData(currentChat.analysisData);
            huContentUserRef.current = currentChat.huContent;
        }
    }, [currentChat, huState]);

    const handleAnalyzeHU = async (huContent: string) => {

        try {
            
            setProgress([]);
            setAnalysisData([]);
            setCurrentChat(null);
            setCurrentChatId(null);

            isCancelledRef.current = false;
            huContentUserRef.current = huContent;
            const controller = new AbortController();
            setAbortController(controller);
            setHUState("Loading")
            const result = await HUInspectorService.analyzeHU(huContent, controller.signal);

            if (isCancelledRef.current) return;

            console.log("result analysis: ", result);
            setProgress(result.progress);

            const data: dataResultAgent[] = [
                {
                    title: "Vacios",
                    items: result.gaps
                },
                {
                    title: "Ambigüedades",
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

            if (!isCancelledRef.current) {
                setAnalysisData(data);
                setHUState("Success");
                
                // Guardar en Firebase
                try {
                    const chatName = generateChatName(huContent);
                    const chatId = await ChatRepository.saveChat({
                        name: chatName,
                        huContent: huContent,
                        analysisData: data,
                        timestamp: new Date(),
                    });
                    
                    const savedChat: ChatHU = {
                        id: chatId,
                        name: chatName,
                        huContent: huContent,
                        analysisData: data,
                        timestamp: new Date(),
                    };
                    
                    setCurrentChat(savedChat);
                    setCurrentChatId(chatId);
                    
                    // Notificar al sidebar para que recargue el historial
                    triggerRefresh();
                } catch (error) {
                    console.error("Error saving chat to Firebase:", error);
                }
            }
        } catch (error) {
            console.error("Error analyzing HU:", error);
            if (!(error instanceof Error && error.name === "AbortError")) {
                setHUState("Error");
            }
        } finally {
            setAbortController(null);
        }
    };

    const generateChatName = (content: string): string => {
        // Extraer las primeras palabras del contenido como nombre
        const words = content.trim().split(/\s+/).slice(0, 5).join(" ");
        return words.length > 50 ? words.substring(0, 50) + "..." : words;
    };

    const handleCancel = () => {
        isCancelledRef.current = true;
        if (abortController) {
            abortController.abort();
        }
        setProgress([]);
        setAnalysisData([]);
        huContentUserRef.current = "";
        setHUState("Idle");
        setAbortController(null);
    };

    const handleReset = () => {
        setHUState("Idle");
        setProgress([]);
        setAnalysisData([]);
        huContentUserRef.current = "";
        setCurrentChat(null);
        setCurrentChatId(null);
    };

    return (
        <div className="w-full h-full flex flex-col items-start justify-start px-4" data-tour="chat-area">
            {
                (huState === "Idle" || (huState === "Loading" && progress.length === 0)) && (
                    <div className="flex items-center justify-center w-full h-full">
                        <WelcomeChat onSubmit={handleAnalyzeHU} onCancel={handleCancel} />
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
                        <ResultAgentPage data={analysisData} huContent={huContentUserRef.current} />
                    </div>
                )
            }
        </div>
    );
}