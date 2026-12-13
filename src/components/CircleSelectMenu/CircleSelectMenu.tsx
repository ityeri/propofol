import {motion} from "framer-motion";
import * as React from "react";
import {useEffect, useRef, useState} from "react";

type CircleSelectMenuParms = {
    elementNums: number
    elements: React.ReactNode[],
    defaultElement: React.ReactNode
    subGuides: number
    onExit: () => number | void
}

export default function CircleSelectMenu(
    {
        elementNums,
        elements,
        defaultElement,
        subGuides,
        onExit
    }: CircleSelectMenuParms
) {
    const [angleOffset, setAngleOffset] = useState(0)
    const prevAngleOffset = useRef(angleOffset)
    const [isFadeIn, setFadeIn] = useState(true)

    const targetAngleOffset = useRef(0)
    const lastWheelTime = useRef<number | null>(null)
    const smoothingFrame = useRef<number | null>(null)

    useEffect(() => {
        setTimeout(() => setFadeIn(false), 3000)
    }, [])

    useEffect(() => () => {
        if (smoothingFrame.current != null) cancelAnimationFrame(smoothingFrame.current)
    }, [])

    // Mouse wheels deliver a handful of large, spaced-out deltaY "notches",
    // which snapped the rotation instantly and felt stiff. Trackpads already
    // deliver many small deltaY events in quick succession, which reads as
    // smooth on its own, so that path is left untouched.
    const runSmoothing = () => {
        if (smoothingFrame.current != null) return

        const step = () => {
            setAngleOffset(prev => {
                const diff = targetAngleOffset.current - prev
                if (Math.abs(diff) < 0.01) {
                    smoothingFrame.current = null
                    return targetAngleOffset.current
                }
                smoothingFrame.current = requestAnimationFrame(step)
                return prev + diff * 0.01
            })
        }
        smoothingFrame.current = requestAnimationFrame(step)
    }

    const handleScroll = (event: React.WheelEvent) => {
        if (isFadeIn) return

        const now = performance.now()
        const timeSinceLastWheel = lastWheelTime.current == null ? 0 : now - lastWheelTime.current
        lastWheelTime.current = now

        const isTrackpad = Math.abs(event.deltaY) < 45 && timeSinceLastWheel < 50

        const angleAmount = event.deltaY * 0.2
        targetAngleOffset.current += angleAmount

        if (isTrackpad) {
            if (smoothingFrame.current != null) {
                cancelAnimationFrame(smoothingFrame.current)
                smoothingFrame.current = null
            }
            setAngleOffset(prev => {
                prevAngleOffset.current = prev
                const next = prev + angleAmount
                targetAngleOffset.current = next
                return next
            })
        } else {
            prevAngleOffset.current = angleOffset
            runSmoothing()
        }
    }

    return (
        <div className="relative size-full overflow-hidden overscroll-none" onWheel={handleScroll}>

            <motion.div
                className="
                absolute
                flex
                items-center justify-center
                rounded-full
                border-0
                border-text-primary
                h-4/3
                min-h-120
                aspect-square
                right-2/3
                top-1/2 -translate-y-1/2
                "
                initial={{
                    transform: "rotate(700deg)",
                }}
                animate={{
                    transform: `rotate(${-angleOffset}deg)`,
                    transition: isFadeIn ? {
                        type: "spring",
                        stiffness: 50,
                        damping: 20,
                        bounce: 0.3,
                        restDelta: 0.001
                    } : {duration: 0},
                }}
                style={{
                    transform: `rotate(${-angleOffset}deg)`
                }}
                exit={{
                    transform: `rotate(${-onExit()}deg)`,
                    transition: {
                        duration: 0.7,
                        ease: "easeInOut"
                    }
                }}
            >
                <div className="relative flex flex-col justify-center size-full">
                    {Array.from({length: elementNums}).map((_, index) => (
                        <div
                            className={`
                            absolute
                            flex
                            flex-row
                            justify-end
                            w-full
                            h-1
                            `}
                            style={{
                                transform: `
                                rotate(${(360 / elementNums) * index}deg)
                                `
                            }}
                        >
                            <div className="w-10 h-full bg-text-primary"/>
                            <div className="relative size-0">
                                <div className="absolute left-4 -translate-y-1/2">
                                    {elements[index] !== undefined ? elements[index] : defaultElement}
                                </div>
                            </div>
                        </div>
                    ))}
                    {Array.from({length: elementNums * subGuides}).map((_, index) => (
                        <div
                            className={`
                            absolute
                            w-full
                            h-1
                            `}
                            style={{
                                transform: `
                                rotate(${(360 / (elementNums * subGuides)) * index}deg)
                                `
                            }}
                        >
                            <div className="w-2 h-full bg-text-primary"/>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    )
}