import InformationBar from "@/components/InformatinoBar";
import CircleSelectMenu from "@/components/CircleSelectMenu/CircleSelectMenu.tsx";
import MenuElement from "@/components/MenuElement";
import ScrambleText from "@/components/ScrambleText";
import {motion, usePresence} from "framer-motion";
import {useEffect, useState} from "react";

export default function Home() {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setTimeout(() => setMounted(true), 1000)
    })

    const [isPresent, safeToRemove] = usePresence();

    useEffect(() => {
        if (!isPresent) {
            const timeoutId = setTimeout(() => safeToRemove(), 2000)
            return () => clearTimeout(timeoutId)
        }
    }, [isPresent, safeToRemove])

    return (
        <motion.div
            className="fixed flex w-screen h-screen -z-10"
            initial={{backgroundColor: "var(--color-background-secondary)"}}
            animate={{backgroundColor: "var(--color-background-primary)"}}
            transition={{
                delay: 0.7,
                duration: 1
            }}
        >
            {mounted && <>
                {/*<div className="relative flex items-center justify-center size-0 top-1/2">*/}
                {/*    <motion.div*/}
                {/*        className="absolute rounded-full aspect-square bg-background-secondary z-10"*/}
                {/*        initial={{width: "0"}}*/}
                {/*        animate={{width: "0"}}*/}
                {/*        exit={{width: "300vmax"}}*/}
                {/*        transition={{*/}
                {/*            ease: "easeInOut",*/}
                {/*            duration: 1.0,*/}
                {/*            delay: 0.7*/}
                {/*        }}*/}
                {/*    />*/}
                {/*</div>*/}
                <motion.div
                    className="relative w-1/2"
                    initial={{opacity: 0, transform: "translateX(-300px)"}}
                    animate={{opacity: 100, transform: "translateX(0)"}}
                    transition={{
                        delay: 0.3,
                        type: "spring",
                        stiffness: 50,
                        damping: 20,
                        bounce: 0.3,
                        restDelta: 0.001
                    }}
                >
                    <CircleSelectMenu
                        elementNums={20}
                        elements={[
                            <MenuElement
                                title="About Me"
                                subtitle=""
                                to="/about"
                                onClick={() => setSelectedIndex(0)}
                            />,
                            <MenuElement
                                title="Astroweave"
                                subtitle="알다가도 모르겠는 세상을 위한"
                                to="/projects/astroweave"
                                onClick={() => setSelectedIndex(2)}
                            />,
                            <MenuElement
                                title="weave"
                                subtitle="중력과 물리력의 알수없는 혼종"
                                to="/projects/weave"
                                onClick={() => setSelectedIndex(3)}
                            />,
                            <MenuElement
                                title="krawen"
                                subtitle="최고의 복사기"
                                to="/projects/krawen"
                                onClick={() => setSelectedIndex(4)}
                            />,
                            // <MenuElement
                            //     title="tetris_generic"
                            //     subtitle="과하게 추상화된"
                            //     to="/projects/tetris-generic"
                            //     onClick={() => setSelectedIndex(5)}
                            // />,
                            <MenuElement
                                title="Rainy Day"
                                subtitle=""
                                to="/rainy"
                                onClick={() => setSelectedIndex(1)}
                            />
                        ]}
                        defaultElement={
                            <div/>
                        }
                        subGuides={5}
                        onExit={() => {
                            console.log('index: ', selectedIndex)
                            if (selectedIndex != null) {
                                return 360 / 20 * selectedIndex
                            } else {
                                return 0
                            }
                        }}
                    />
                </motion.div>

                <div className="flex flex-1 flex-col justify-center items-center">
                    <ScrambleText as="h1" className="text-6xl" text="Propofol" duration={2} delay={0.4} ease="easeInOut"/>
                    <div className="h-3"/>
                    <ScrambleText as="a" className="text-2xl" text="Form Follows Function" duration={2} delay={0.4} ease="easeInOut"/>
                    <ScrambleText as="small" className="text-lg" text="site by ityeri" duration={2} delay={1.1} ease="easeInOut"/>
                </div>

                <div className="w-1/5"/>

                <div className="absolute w-1/3 max-w-100 min-w-50 h-full right-0">
                    <InformationBar
                        githubUrl="https://github.com/ityeri/propofol"
                        githubProjectName="propofol"
                    />
                </div>
            </>}
        </motion.div>
    )
}