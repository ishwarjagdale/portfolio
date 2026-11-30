import './App.css'
import {NameCard} from "./components/NameCard.jsx";
import {MediaLinks} from "./components/MediaLinks.jsx";
import {Section} from "./utils/Section.jsx";
import {ResumeBtn} from "./components/ResumeBtn.jsx";
import {Skills} from "./components/Skills.jsx";
import {Experiences} from "./components/Experiences.jsx";
import {ContactInfo} from "./components/ContactInfo.jsx";
import {Certifications} from "./components/Certifications.jsx";
import {Projects} from "./components/Projects.jsx";
import {Education} from "./components/Education.jsx";


function App() {
    return (<>
        {/* me */}
        <div>
            <div className={"column"}>
                <NameCard/>
                <MediaLinks/>
                <ContactInfo/>
                <Skills/>
                <ResumeBtn/>
                <br/>
            </div>
            {/* main */}
            <div className={"column"}>
                <Section title={"aboutMe"}>
                    <p id={"aboutMe"}>
                        I build web products end-to-end — from the database schema to the last easing curve — and I care
                        most about the parts users never notice: fast loads, honest errors, boring deploys.
                    </p>
                </Section>
                <Experiences/>

            </div>

            {/* details */}
            <div className={"column"}>
                <Certifications/>
                <Projects/>
                <Education/>
            </div>
        </div>

        <footer>
            <a href={"https://ishcodes.in"}>ishcodes.in</a>|<span>made by me!</span>
        </footer>
    </>)
}

export default App
