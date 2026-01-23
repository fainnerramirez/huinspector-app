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
            <div className="relative">
                <TextAnimateHU
                    key={index}
                    animation="slideUp"
                    duration={5}
                    by="text"
                    className={cn("text-2xl md:text-5xl font-bold text-center shimmer-text")}
                >
                    {messageState[index]}
                </TextAnimateHU>
                <style>{`
                    @keyframes shimmer {
                        0% {
                            background-position: -1000px 0;
                        }
                        100% {
                            background-position: 1000px 0;
                        }
                    }
                    
                    .shimmer-text {
                        background: linear-gradient(
                            90deg,
                            rgba(0, 0, 0, 0.8) 0%,
                            rgba(0, 0, 0, 1) 25%,
                            rgba(255, 255, 255, 1) 50%,
                            rgba(0, 0, 0, 1) 75%,
                            rgba(0, 0, 0, 0.8) 100%
                        );
                        background-size: 1000px 100%;
                        -webkit-background-clip: text;
                        background-clip: text;
                        -webkit-text-fill-color: transparent;
                        animation: shimmer 3s linear infinite;
                    }
                    
                    .dark .shimmer-text {
                        background: linear-gradient(
                            90deg,
                            rgba(255, 255, 255, 0.8) 0%,
                            rgba(255, 255, 255, 1) 25%,
                            rgba(255, 255, 255, 1) 50%,
                            rgba(255, 255, 255, 1) 75%,
                            rgba(255, 255, 255, 0.8) 100%
                        );
                        background-size: 1000px 100%;
                        -webkit-background-clip: text;
                        background-clip: text;
                        -webkit-text-fill-color: transparent;
                        animation: shimmer 3s linear infinite;
                    }
                `}</style>
            </div>
        </div>
    );
}