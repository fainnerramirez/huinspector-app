import { cn } from "@/lib/utils";
import { useHuStore } from "@/store/huinspector-store";
import TextareaInput from "../app/textarea-input";
import { TextAnimate } from "../ui/text-animate";

interface WelcomeChatProps {
    onSubmit: (content: string) => Promise<void>
    onCancel?: () => void
}

export default function WelcomeChat({ onSubmit, onCancel }: WelcomeChatProps) {

    const { huState } = useHuStore();

    return (
        <div className="w-full max-w-4xl mx-auto">
            <TextAnimate
                animation='scaleUp'
                duration={0.6}
                className={cn("text-3xl md:text-5xl font-medium mb-8 text-center")}
            >
                ¿Qué HU deseas analizar hoy?
            </TextAnimate>
            <div className="animate-in fade-in duration-700 w-full">
                <TextareaInput
                    onSubmit={onSubmit}
                    onCancel={onCancel}
                    disabled={huState === "Loading"}
                />
            </div>
        </div>
    )
}