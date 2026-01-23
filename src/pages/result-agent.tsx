import FloatingAIChat from "@/components/chat/floating-ai-chat";
import CardResult, { type CardResultItemProps } from "@/components/resultAgent/CardResult";
import { cn } from "@/lib/utils";

export interface dataResultAgent {
    title: string,
    items: CardResultItemProps[]
}

export interface ResultAgentPageProps {
    data: dataResultAgent[],
    huContent: string
}

export default function ResultAgentPage({ data, huContent }: ResultAgentPageProps) {
    return (
        <>
            <div className={cn("w-full max-w-7xl mx-auto")}>
                <CardResult data={data} />
            </div>
            <FloatingAIChat resultAnalysis={JSON.stringify(data)} huContent={huContent} />
        </>
    )
}