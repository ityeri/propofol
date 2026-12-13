import * as React from "react";
import type {Easing} from "framer-motion";
import {useScramble} from "@/useScramble.ts";

type ScrambleTextParms = {
    as?: keyof React.JSX.IntrinsicElements
    text: string
    duration: number
    delay: number
    ease: Easing
    className?: string
}

export default function ScrambleText(
    {as: Tag = "span", text, duration, delay, ease, className}: ScrambleTextParms
) {
    const output = useScramble(text, duration, delay, ease)
    return <Tag className={className}>{output}</Tag>
}
