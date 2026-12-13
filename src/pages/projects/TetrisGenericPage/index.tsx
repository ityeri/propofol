import SubPageWrapper from "@/components/SubPageWrapper";
import {motion} from "framer-motion";
import * as React from "react";
import {ProjectInfo} from "@/components/ProjectInfo";

export default function TetrisGenericPage() {

    const bodyElements: React.ReactNode[] = [
        <ProjectInfo
            projectName="tetris_generic"
            projectUrl="https://github.com/ityeri/tetris_generic"
            projectStatuses={{
                "latest source branch": "main",
                "status": "version released",
                "with": "python",
                "since": "2026.2"
            }}
        />,
        <p>인터페이스화된, 곳곳에 연결이 용이한 테트리스 로직</p>,
    ]

    return <div className="fixed w-screen h-screen">
        <SubPageWrapper
            bgColor="var(--color-background-primary)"
            githubUrl="https://github.com/ityeri/tetris_generic"
            githubProjectName="tetris_generic"
            infoButtonSubtitle="project"
            infoButtonTitle="tetris_generic"
            infoTitle="프로젝트에 대한"
            info={<></>}
        >
            <div className="flex justify-center size-full overflow-y-scroll">
                <div className="w-2/3 my-100 h-fit">
                    {bodyElements.map((element, index) => (
                        <motion.div
                            key={index}
                            initial={{opacity: 0, transform: "translateY(100px)"}}
                            animate={{opacity: 100, transform: "translateY(0)"}}
                            transition={{
                                duration: 0.7,
                                delay: 1 + 0.12 * index,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                        >
                            {element}
                        </motion.div>
                    ))}
                </div>
            </div>
        </SubPageWrapper>
    </div>
}
