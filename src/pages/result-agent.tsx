import CardResult, { type CardResultItemProps } from "@/components/resultAgent/CardResult";
import { cn } from "@/lib/utils";

interface ResultAgentPageProps {
    title: string,
    items: CardResultItemProps[]
}

export default function ResultAgentPage(data: ResultAgentPageProps) {
    return (
        <div className={cn("w-full flex justify-center items-center")}>
            <CardResult {...data} />
        </div>
    )
}