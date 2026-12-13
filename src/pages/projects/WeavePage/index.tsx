import SubPageWrapper from "@/components/SubPageWrapper";
import {motion} from "framer-motion";
import * as React from "react";
import {ProjectInfo} from "@/components/ProjectInfo";
import weaveScreenshotImage from "@/assets/about/weave-screenshot.png"
import { BlockMath } from "react-katex"
import "katex/dist/katex.min.css"

export default function WeavePage() {

    const bodyElements: React.ReactNode[] = [
        <ProjectInfo
            projectName="weave"
            projectUrl="https://github.com/ityeri/weave"
            projectStatuses={{
                "latest source branch": "main",
                "status": "on developing",
                "with": "rust",
                "since": "2025.9"
            }}
        />,
        <div className="flex flex-col gap-5 mb-10">
            <p>
                아스트로위브 프로젝트의 개발이 멈춘 이유 중 하나입니다.
                노드의 데이터를 긁어오는 건 쉽지만, 그 노드의 위치를 깔끔하고 보기 좋게 조정하는 게 굉장히 어렵습니다.
                사실 노드의 데이터를 가져오는 부분은 사실상 작업할 게 없고,
                그 이후에 손댄 곳은 전부 저 노드의 위치를 보기 좋게 조정하는 파트입니다
            </p>
            <p>
                아스트로위브 프로젝트는 원래 노드의 위치 조정을 위해 Box2D 라는 기성 물리엔진을 사용했습니다.
                내장된 Joint 기능으로 노드 그래프의 형태를 다질 수 있었지만
                Joint 수에 따라 성능이 매우 떨어지고, Joint 의 동작을 노드 간 관계에 따라 직접 설정하기가 어렵습니다.
            </p>
            <p>
                weave 는 범용적인 물리엔진이 아니라, 오로지 노드 그래프를 위한 물리엔진으로써 개발되고 있습니다.
                노드 그래프라는 독특한 환경에서 적용할 수 있는 다양한 최적화 기법을 써먹을 수 있고,
                노드 간 상호작용을 더 정밀하고 다양하게 조정할 수 있습니다
            </p>
        </div>,
        <h3>기술적으로는...</h3>,
        <div className="flex flex-col gap-5 mb-10">
            <p>
                가장 기초적으론, 중력 방정식에 기반합니다
            </p>
            <BlockMath math="F = G \frac{m_1 m_2}{r^2}"/>
            <p>
                노드가 자신의 1촌 노드와 일정한 거리를 가지도록 하기 위해 거리 부분만 살짝 수정합니다
            </p>
            <BlockMath math="F = G \frac{m_1 m_2}{|r - i|^2}"/>
            <p>
                기존엔 중력장이 오로지 물체의 중심으로만 향했었지만, 이젠 중력장이 물체의 주변 i 반지름의 원을 가리킵니다.
                이렇게 하면 노드 2개가 서로 가까워지는 것이 아니라 일정한 거리를 유지합니다.
            </p>
            <p>
                저 i 의 값은 설정하기 나름입니다. 노드로 들어오는 엣지 수로 할 수도 있고, 나가는 엣지 수로 할 수도 있습니다.
                각 노드의 물리적 무게 또한 노드의 중요도를 평가할 수 있는 차수 같은 값에 따라 설정할 수 있습니다
            </p>
            <div className="flex justify-center h-100">
                <img src={weaveScreenshotImage}/>
            </div>
            <small className="text-text-secondary">
                weave 로 가장 큰 노드 A, B 를 만들고 이 A 와 B 에 각각 연결되는 노드를 여러 개 만든 모습
            </small>
        </div>,
    ]

    return <div className="fixed w-screen h-screen">
        <SubPageWrapper
            bgColor="var(--color-background-primary)"
            githubUrl="https://github.com/ityeri/weave"
            githubProjectName="weave"
            infoButtonSubtitle="project"
            infoButtonTitle="weave"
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
