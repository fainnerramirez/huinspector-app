import { cn } from "@/lib/utils"
import {
    AnimatePresence,
    motion,
    type MotionProps,
    type Variants,
} from "motion/react"
import { type ElementType, memo } from "react"

/* ───────────────── TYPES ───────────────── */

type AnimationType = "text" | "word" | "character" | "line"

type AnimationVariant =
    | "fadeIn"
    | "blurIn"
    | "blurInUp"
    | "blurInDown"
    | "slideUp"
    | "slideDown"
    | "slideLeft"
    | "slideRight"
    | "scaleUp"
    | "scaleDown"

interface TextAnimateProps extends MotionProps {
    children: string
    className?: string
    segmentClassName?: string
    delay?: number
    duration?: number
    variants?: Variants
    as?: ElementType
    by?: AnimationType
    startOnView?: boolean
    once?: boolean
    animation?: AnimationVariant
    accessible?: boolean
}

/* ───────────────── CONSTANTS ───────────────── */

const staggerTimings: Record<AnimationType, number> = {
    text: 0.06,
    word: 0.05,
    character: 0.03,
    line: 0.06,
}

const defaultContainerVariants: Variants = {
    hidden: { opacity: 1 },
    show: {
        opacity: 1,
        transition: { delayChildren: 0, staggerChildren: 0.05 },
    },
    exit: {
        opacity: 0,
        transition: { staggerChildren: 0.05, staggerDirection: -1 },
    },
}

const defaultItemVariants: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
    exit: { opacity: 0 },
}

/* ───────────────── ANIMATION PRESETS ───────────────── */

const animationPresets: Record<
    AnimationVariant,
    { container: Variants; item: Variants }
> = {
    fadeIn: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } }, exit: { opacity: 0, y: 20, transition: { duration: 0.3 } } },
    },
    blurIn: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, filter: "blur(10px)" }, show: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.3 } }, exit: { opacity: 0, filter: "blur(10px)", transition: { duration: 0.3 } } },
    },
    blurInUp: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, y: 20, filter: "blur(10px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.3 } }, exit: { opacity: 0, y: 20, filter: "blur(10px)", transition: { duration: 0.3 } } },
    },
    blurInDown: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, y: -20, filter: "blur(10px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.3 } } },
    },
    slideUp: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } },
    },
    slideDown: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, y: -20 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } }, exit: { opacity: 0, y: 20, transition: { duration: 0.3 } } },
    },
    slideLeft: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, x: 20 }, show: { opacity: 1, x: 0, transition: { duration: 0.3 } }, exit: { opacity: 0, x: -20, transition: { duration: 0.3 } } },
    },
    slideRight: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { duration: 0.3 } }, exit: { opacity: 0, x: 20, transition: { duration: 0.3 } } },
    },
    scaleUp: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, scale: 0.5 }, show: { opacity: 1, scale: 1, transition: { duration: 0.3, type: "spring", damping: 15, stiffness: 300 } }, exit: { opacity: 0, scale: 0.5, transition: { duration: 0.3 } } },
    },
    scaleDown: {
        container: defaultContainerVariants,
        item: { hidden: { opacity: 0, scale: 1.5 }, show: { opacity: 1, scale: 1, transition: { duration: 0.3, type: "spring", damping: 15, stiffness: 300 } }, exit: { opacity: 0, scale: 1.5, transition: { duration: 0.3 } } },
    },
}

/* ───────────────── COMPONENT ───────────────── */

const TextAnimateBase = ({
    children,
    delay = 0,
    duration = 0.3,
    variants,
    className,
    segmentClassName,
    as: Component = "p",
    startOnView = true,
    once = true,
    by = "word",
    animation = "fadeIn",
    accessible = true,
    ...props
}: TextAnimateProps) => {
    const MotionComponent = motion.create(Component)

    let segments: string[] = []
    switch (by) {
        case "word": segments = children.split(/(\s+)/); break
        case "character": segments = children.split(""); break
        case "line": segments = children.split("\n"); break
        default: segments = [children]
    }

    const preset = animationPresets[animation]
    const containerVariants: Variants = variants ? variants : preset.container as Variants
    const itemVariants: Variants = preset.item as Variants

    return (
        <AnimatePresence mode="popLayout">
            <MotionComponent
                variants={containerVariants}
                initial="hidden"
                animate={startOnView ? "show" : undefined}
                exit="exit"
                viewport={{ once }}
                aria-label={accessible ? children : undefined}
                className={cn(
                    "w-full max-w-full whitespace-normal break-words overflow-wrap-anywhere font-['Outfit_Variable',sans-serif]",
                    className
                )}
                {...props}
            >
                {accessible && <span className="sr-only">{children}</span>}

                {segments.map((segment, i) => (
                    <motion.span
                        key={`${by}-${i}`}
                        variants={itemVariants}
                        custom={i * staggerTimings[by]}
                        aria-hidden={accessible ? true : undefined}
                        className={cn(
                            by === "line"
                                ? "block whitespace-normal break-words"
                                : "inline-block whitespace-normal break-words",
                            segmentClassName
                        )}
                    >
                        {segment}
                    </motion.span>
                ))}
            </MotionComponent>
        </AnimatePresence>
    )
}

export const TextAnimateHU = memo(TextAnimateBase)