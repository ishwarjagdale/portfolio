import {Section} from "../utils/Section.jsx";

export function Projects() {
    return <Section title={"projects"}>
        <div className={"projectBlock"}>
            <ul>
                <li><a href={"https://github.com/ishwarjagdale/reactron-project"}>Digital Well-being and Desktop Companion</a></li>
                <li><a href={"https://github.com/ishwarjagdale/sys.mon"}>[sysmon] - Server Resource Monitoring Tool</a></li>
            </ul>
        </div>
    </Section>
}