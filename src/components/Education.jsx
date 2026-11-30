import {Section} from "../utils/Section.jsx";
import {Exp} from "./Experiences.jsx";

export function Education() {
    return <Section title={"education"}>
        <div className="expBlock">
            <ul>
                <Exp dateFormat={{month: undefined, year: "numeric"}} experience={{
                    title: "Computer Science and Engineering",
                    organization: "B.Tech",
                    startDate: "2020-01-01",
                    endDate: "2024-01-01",
                    location: "Chhatrapati Sambhajinagar, Maharashtra",
                    about: "Deogiri Institute of Engineering and Management Studies"
                }}/>
            </ul>
        </div>
    </Section>
}