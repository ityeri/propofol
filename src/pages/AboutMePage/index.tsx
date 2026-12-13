import SubPageWrapper from "@/components/SubPageWrapper";
import {motion} from "framer-motion";
import * as React from "react";

export default function AboutMePage() {

    const bodyElements: React.ReactNode[] = [
        <h1>About</h1>,
        <h1>Me</h1>,
        <div className="flex flex-col gap-5 mb-10">
            <p>
                보여줄만한 것이 없다는 고민은 꽤 전부터 들었습니다. 적어도 눈으로 보고 눌러볼 수 있는 그런 것들은 많이 없는 것 같습니다.
                그래도 옛날엔 개발을 하는 게 누군가에게 보여주기 위한 목적은 아니었습니다.
            </p>
            <p>
                엔트리로 블록 코딩을 제일 처음 시작했을 땐 코드가 돌아가는 원리를 이해하고, 작동하는 모습을 눈으로 보는 게 즐거웠고,
                파이썬으로 텍스트 코딩을 시작했을 땐 계산하는 데이터들을 구조화하는 게 재밌었고,
                여러 언어를 배우고 예전보다 눈이 넓어진 지금은, 시스템 자체를 추상화하고, 나누고, 이걸 조립하여
                꼭 여러 부품을 조립하여 하나의 거대한 기계가 나오는 것마냥 프로그램을 만들어가는 데에 즐거움을 느낍니다
            </p>
            <p>
                이 중 아무것도 눈에는 보이지 않습니다. 블록 코딩을 하던 때는 모를까,
                처음 텍스트 코딩을 접하고 내가 열심히 구조화한 데이터는 막상 실행했을 땐 별 차이가 없고,
                지금에 와서 시스템 자체를 여러 단위로 바라보고,
                이걸 인터페이스화하는 것도 보기엔 차이가 없습니다.
            </p>
            <p>
                근데 이상하게도 눈에 보이지도 않고,
                암호 같은 영어와 기호, 숫자의 조합으로 표현되는 이 구조를 짜고 구축하는 게 너무나도 흥미롭습니다
            </p>
            <p>
                보이는 것을 많이 만들지 못했다는 고민은 이제 별로 하지 않으려 합니다.
                어떠한 시스템이나 서비스나 앱이든, 그게 뭐가 됐든
                정말 견고하고 미려해지기 위해선 보이지 않는 곳이 가장 중요하다는 걸 약간 배웠습니다
            </p>
        </div>,
    ]

    return <div className="fixed w-screen h-screen">
        <SubPageWrapper
            bgColor="var(--color-background-primary)"
            githubUrl="https://github.com/ityeri"
            githubProjectName="ityeri"
            infoButtonSubtitle="about..."
            infoButtonTitle="Me"
            infoTitle="나에 대한"
            info={<div className="flex flex-col gap-5 break-keep">
                <h1 className="text-lg">Wasans</h1>
            </div>}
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