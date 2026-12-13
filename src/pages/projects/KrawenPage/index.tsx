import SubPageWrapper from "@/components/SubPageWrapper";
import {motion} from "framer-motion";
import * as React from "react";
import {ProjectInfo} from "@/components/ProjectInfo";

export default function KrawenPage() {

    const bodyElements: React.ReactNode[] = [
        <ProjectInfo
            projectName="krawen"
            projectUrl="https://github.com/ityeri/krawen/tree/develop"
            projectStatuses={{
                "latest source branch": "develop",
                "status": "on developing",
                "with": "python",
                "since": "2025.9"
            }}
        />,
        <p>
            저희 학교에 여러 재밌는 사건이나, 썰, 학생에 대한 글이 올라오는 자체 개발 사이트가 있습니다.
            자습 시간에 이거저거 읽는 재미가 쏠쏠한데 사이트가 불시에 터지는 문제가 있습니다.
            이 프로젝트는 자꾸만 터지는 이 사이트를 통째로 카피뜨고 미러링 해보자는 취지에서 시작됐습니다.
        </p>,
    ]

    return <div className="fixed w-screen h-screen">
        <SubPageWrapper
            bgColor="var(--color-background-primary)"
            githubUrl="https://github.com/ityeri/krawen"
            githubProjectName="krawen"
            infoButtonSubtitle="project"
            infoButtonTitle="krawen"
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
