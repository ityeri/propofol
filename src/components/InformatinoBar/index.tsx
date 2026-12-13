import ExpendableIconButton from "@/components/ExtendableIconButton"
import GithubIcon from "@/assets/github-icon.png"
import BackIcon from "@/assets/back-icon.svg";
import {Link} from "react-router-dom";
import {motion} from "framer-motion";

type InformationBarParms = {
    githubUrl: string
    githubProjectName: string
    withBackButton?: boolean
    fadeInDelay?: number
}

export default function InformationBar(
    {githubUrl, githubProjectName, withBackButton = false, fadeInDelay = 0}: InformationBarParms
) {
    return <div className="relative flex flex-col size-full justify-center">
        <div className="relative flex flex-col p-5 gap-5">
            <motion.div
                initial={{transform: "translateX(50%)"}}
                animate={{transform: "translateX(0)"}}
                transition={{ease: "backOut", duration: 0.5, delay: fadeInDelay}}
                className="flex w-full h-20 justify-end"
            >
                <Link to={githubUrl} className="contents">
                    <ExpendableIconButton
                        icon={GithubIcon}
                        subtitle="Original source from"
                        title={githubProjectName}
                    />
                </Link>
            </motion.div>
            <div className="h-5"/>
            {
                withBackButton ?
                    <motion.div
                        initial={{transform: "translateX(50%)"}}
                        animate={{transform: "translateX(0)"}}
                        transition={{ease: "backOut", duration: 0.5, delay: fadeInDelay + 0.1}}
                        className="flex w-full h-20 justify-end"
                    >
                        <Link to="/home" className="contents">
                            <div className="h-full p-4 aspect-square bg-background-secondary rounded-full">
                                <img src={BackIcon}/>
                            </div>
                        </Link>
                    </motion.div> :
                    <></>
            }
        </div>
    </div>
}
