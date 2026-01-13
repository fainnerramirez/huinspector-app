import { cn } from "@/lib/utils";
import React from "react";
import TextareaInput from "../app/textarea-input";
import { TextAnimate } from "../ui/text-animate";

interface WelcomeChatProps {
    onSubmit: (content: string) => Promise<void>
}

export default function WelcomeChat({ onSubmit }: WelcomeChatProps) {
    return (
        <React.Fragment>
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
                />
            </div>
        </React.Fragment>
    )
}