import {useEffect, useRef} from "react";
import {NameCard} from "./components/NameCard.jsx";
import {Navigator} from "./components/Navigator.jsx";
// import {SkillsView} from "./components/SkillsView.jsx";
import {ProjectsView} from "./components/ProjectsView.jsx";
// import {ContactMeView} from "./components/ContactMeView.jsx";
import {ExperienceView} from "./components/ExperienceView.jsx";
import {CertificationsView} from "./components/CertificationsView.jsx";

const navigationOrder = {
    experience: ExperienceView,
    projects: ProjectsView,
    // skills: SkillsView,
    certifications: CertificationsView,
    // contactMe: ContactMeView,
}

export function App() {
    const ref = useRef(null);

    useEffect(() => {
        const handler = (evt) => {
            if (ref && ref.current) {
                ref.current.style.background = `radial-gradient(circle at ${evt.clientX}px ${evt.clientY}px, rgb(70 0 255 / 10%) 0px, transparent 560px)`;
            }
        }
        window.addEventListener("mousemove", handler);
        return () => window.removeEventListener("mousemove", handler);
    }, [ref])

    return <>
        <div ref={ref} id={"bg-grad"} className={"w-screen h-screen fixed -z-10 top-0 left-0"}/>
        <div className={"max-w-5xl w-full p-10 lg:p-20 relative"}>
            <main className={"w-full gap-8 flex flex-col justify-center items-center"}>
                <div className={"hidden lg:block lg:h-[20vh]"}></div>
                <NameCard/>
                {
                    Object.entries(navigationOrder).map(([name, ViewComponent], ) => <ViewComponent key={name + "ViewComponent"} />)
                }
                <div className={"hidden lg:block lg:h-80"}></div>
            </main>
            <Navigator order={Object.keys(navigationOrder)}/>
            <footer className={"mb-20 flex flex-col items-center justify-center gap-2 font-[Jetbrains_Mono] flex-wrap"}>
                <a href={"https://ishcodes.in"} className={"text-teal-400"}>ishcodes.in</a> v3 <span>designed & made by me!</span>
            </footer>
        </div>
    </>
}