import {Route, Routes} from "react-router";
import {AnimatePresence} from "framer-motion";
import Home from "./pages/Home";
import {RainyDayPage} from "@/pages/RainyDayPage";
import {useLocation} from "react-router-dom";
import AboutMePage from "@/pages/AboutMePage";
import AstroweavePage from "@/pages/projects/AstroweavePage";
import WeavePage from "@/pages/projects/WeavePage";
import KrawenPage from "@/pages/projects/KrawenPage";
import TetrisGenericPage from "@/pages/projects/TetrisGenericPage";

function App() {
    const location = useLocation()

    return (
        <AnimatePresence mode="popLayout">
            <Routes location={location} key={location.pathname}>
                <Route path="/home" element={<Home/>}/>
                <Route path="/rainy" element={<RainyDayPage/>}/>
                <Route path="/about" element={<AboutMePage/>}/>
                <Route path="/projects/astroweave" element={<AstroweavePage/>}/>
                <Route path="/projects/weave" element={<WeavePage/>}/>
                <Route path="/projects/krawen" element={<KrawenPage/>}/>
                <Route path="/projects/tetris-generic" element={<TetrisGenericPage/>}/>
            </Routes>
        </AnimatePresence>
    )
}

export default App
