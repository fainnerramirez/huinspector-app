import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { TextAnimateHU } from "../ui/text-animate-hu";

interface PreviewMessageStateProps {
    messageState: string[];
}

export default function PreviewMessageState({
    messageState,
}: PreviewMessageStateProps) {

    const [index, setIndex] = useState(0);

    useEffect(() => {

        if (messageState.length === 0) return;

        const interval = setInterval(() => {
            setIndex((prev) => {
                const nextIndex = prev + 1;
                return nextIndex < messageState.length ? nextIndex : prev;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, [messageState]);

    return (
        <div className={cn("w-full max-w-3xl mx-auto flex justify-center px-4 wrap-break-words")}>
            <TextAnimateHU
                key={index}
                animation="slideUp"
                duration={5}
                by="text"
                className={cn("text-2xl md:text-5xl font-bold text-center")}
            >
                {messageState[index]}
            </TextAnimateHU>
        </div>
    );
}