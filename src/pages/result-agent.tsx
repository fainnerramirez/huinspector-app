import { IconButton } from "@/components/animate-ui/components/buttons/icon";
import FloatingAIChat from "@/components/chat/floating-ai-chat";
import CardResult, { type CardResultItemProps } from "@/components/resultAgent/CardResult";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft, ExternalLink } from "lucide-react";

export interface dataResultAgent {
    title: string,
    items: CardResultItemProps[]
}

export interface ResultAgentPageProps {
    data: dataResultAgent[],
    huContent: string,
    reset: () => void
}

export default function ResultAgentPage({ data, huContent, reset }: ResultAgentPageProps) {
    return (
        <>
            <div className="flex gap-2 items-center justify-between max-w-7xl mx-auto mt-4">
                <div className="flex gap-2">
                    <IconButton
                        onClick={reset}
                        className="cursor-pointer"
                    >
                        <ArrowLeft />
                    </IconButton>
                    <h2 className="text-2xl font-bold">Análisis de la Historia de Usuario</h2>
                </div>
                <Button
                    variant="link"
                    className="flex gap-2 mb-4 text-sm cursor-pointer"
                    onClick={() => {
                        const huWindow = window.open("", "_blank");
                        huWindow?.document.write(`<pre>${huContent}</pre>`);
                    }}>
                    Ver HU Completa
                    <ExternalLink />
                </Button>
            </div>
            <div className={cn("w-full max-w-7xl mx-auto")}>
                <CardResult data={data} />
            </div>
            <FloatingAIChat resultAnalysis={JSON.stringify(data)} huContent={huContent} />
        </>
    )
}