import SubPageWrapper from "@/components/SubPageWrapper";
import {motion} from "framer-motion";
import * as React from "react";
import {ProjectInfo} from "@/components/ProjectInfo";
import nodeExplanationImage from "@/assets/about/node-explanation.png"
import astroweaveImage1 from "@/assets/about/astroweave1.png"
import astroweaveImage2 from "@/assets/about/astroweave2.png"

export default function AstroweavePage() {

    const bodyElements: React.ReactNode[] = [
        <ProjectInfo
            projectName="Astroweave"
            projectUrl="https://github.com/ityeri/Astroweave/tree/develop"
            projectStatuses={{
                "latest source branch": "develop",
                "status": "paused for a while",
                "with": "kotlin",
                "since": "2025.2"
            }}
        />,
        <div className="flex flex-col gap-5 mb-10">
            <p>
                인터넷이 웹이라는 유사어로도 자주 표현되는 이유는 인터넷의 모든 요소가 서로 거미줄처럼 얽혀 연결되어 있기 때문입니다.
                이 거대한 정보의 바다의 연결성을 단적으로 표현하긴 힘들겠지만 이 프로젝트는 간단하면서도 합리적인 방법으로 이 연결과 간선을 표현합니다.
                웹페이지가 노드이고, 엣지가 리다이렉션 링크인 거대한 노드 그래프를 만드는 겁니다
            </p>
            <p>
                웹페이지 A 부터 시작해 봅시다. 이 A 에는 다른 웹페이지 B, C, D 로 이어지는 리다이렉션 링크가 들어 있습니다.
                이걸 보고 종이에 A 라는 이름의 점과 B, C, D 라는 점을 찍고 A 점을 각각 B, C, D 점에 선으로 연결합니다
            </p>
            <div className="flex justify-center h-100">
                <img src={nodeExplanationImage} className="object-contain"/>
            </div>
            <p>
                이후 같은 과정을 새로 찾은 B, C, D 에도 반복합니다.
                B 에서 새 링크를 찾아 점을 찍고 선을 긋고, C 에서도 찾아 긋고, D 에도...
                이걸 재귀적으로 계속해서 반복하고, 노드 간의 위치를 정리해 주면 이런 모습이 나옵니다
            </p>
            <div className="flex justify-center h-100">
                <img src={astroweaveImage1} className="object-contain"/>
            </div>
            <div className="flex justify-center h-100">
                <img src={astroweaveImage2} className="object-contain"/>
            </div>
            <p>
                처음 이 모습을 봤을 땐 정말로 신기했었습니다.
                단순히 웹사이트 리다이렉션 링크를 모아 점을 찍고 연결하기를 반복했는데 여기서 우주처럼 생긴 뭔가가 나왔습니다.
            </p>
        </div>,
        <h3>기술적으로는...</h3>,
        <div className="flex flex-col gap-5 mb-10">
            <p>
                매우 극 초기에, 프로젝트 이름도 다르고 작성 언어도 python 으로 다를 시절,
                이 프로젝트는 순수한 BFS 알고리즘 형태였습니다.
                초기엔 별 생각 없이 이 BFS 알고리즘을 굴렸지만 이내 성능적, 흐름적인 문제가 생겼습니다.
            </p>
            <p>
                BFS 는 보통 계층적인 구조를 탐색하는 용도입니다.
                하지만 앞서 만든 노드 그래프는 부모 자식이 명확한 계층 구조가 아니라, 서로 구분 없이 얽힌 형태입니다.
                순수한 계층적 발상으로 저 노드 그래프를 표현한다면, 자식 노드가 부모의 부모와 이어지는 등, 구조가 매우 난잡해집니다
                또 루프 사이클이 명확한 BFS 의 특성상, 반복이 진행되면서 탐색해야 할 노드의 수가 기하급수적으로 증가하고,
                메모리를 미친 듯이 먹기 시작합니다
            </p>
            <p>
                프로젝트가 kotlin 으로 다시 작성되고, 대대적인 구조 변화를 하고 나선 BFS 를 살짝 비튼 형태를 사용했습니다.
                BFS 에선 여러 개의 부모 노드를 처리하여 그 자식들을 뽑아내고, 또 그 자식들을 부모 노드로 취급하여 거기서 자식을 뽑아내기를 반복하는데,
                새로 작성된 프로젝트에선 이 루프 사이클의 개념을 없앴습니다.
            </p>
            <p>
                대신 대기열을 도입하여, 대기열에서 노드에 해당하는 웹페이지 하나를 뽑아 해당 사이트의 모든 리다이렉션 링크를 뽑고,
                그 링크를 하나하나 노드로써 다시 대기열에 밀어 넣는 방식입니다.
            </p>
            <p>
                이로 BFS 에서 터지는 구조 문제, 기하급수적 메모리 폭탄 문제를 해결했습니다.
                대기열을 도입하여 루프를 없앰으로써 복잡한 노드 그래프를 계층적으로 보지 않고,
                대기열에 추가되는 노드의 수는 노드를 처리할 수 있는 속도에 따라 일정하게 제한됩니다.
            </p>
            <p>
                가장 큰 이점은 병렬 처리가 수월해진다는 점입니다. CPU 테스크 스케줄링처럼,
                여러 개의 코루틴을 만들고, 각 코루틴이 대기열에서 노드를 뽑아와 연결된 노드를 조사하고 대기열에 다시 밀어넣기를 계속 반복하는 것입니다.
                웹페이지를 가져온다는 프로젝트의 특성상 거의 대부분이 네트워크 IO 작업이며 코루틴의 특성을 제대로 활용할 수 있습니다
            </p>
            <p>
                마지막 벤치마크에선 초당 30개에서 빠르면 60개의 웹사이트(노드) 데이터를 수집했습니다
            </p>
        </div>,
    ]

    return <div className="fixed w-screen h-screen">
        <SubPageWrapper
            bgColor="var(--color-background-primary)"
            githubUrl="https://github.com/ityeri/Astroweave"
            githubProjectName="Astroweave"
            infoButtonSubtitle="project"
            infoButtonTitle="Astroweave"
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
