import {Section} from "../utils/Section.jsx";

export function Exp({dateFormat={month: "short", year: "numeric"}, experience}) {
    return <li key={experience.organization + "/" + experience.startDate}>
        <div className={"jobTitle"}>
            <h3>{experience.title}</h3>
            <h3>{experience.organization}</h3>
        </div>
        <div className={"timeline"}>
            {experience.startDate &&
                <span>{new Date(experience.startDate).toLocaleDateString(undefined, {...dateFormat})}</span>}
            {experience.endDate !== "" && <span>{experience.endDate ?

                experience.endDate &&
                <span>{new Date(experience.endDate).toLocaleDateString(undefined, {...dateFormat})}</span>

                : "Present"}</span>}
            {experience.location && <span>{experience.location}</span>}
        </div>
        {experience.about && <p>{experience.about}</p>}
        {experience.description && <ul>
            {
                experience.description.map((item) => <li key={item.toString()}><span style={{textAlign: "justify"}}>
                    - {item}
                </span></li>)
            }
        </ul>}
    </li>
}

export function Experiences() {
    const experiences = [
        {
            title: "Specialist Programmer",
            organization: "Infosys",
            startDate: "2024-09-16",
            endDate: undefined,
            location: "Pune, Maharashtra",
            about: "Client project: a global employee equity‑plan platform serving 1000+ client companies",
            description: [
                "Cut production build time from 4 hours to 2 minutes and shrank build size by 97.5% through re‑architecting theming across 1000+ client configurations.",
                "Own the multi‑channel 2FA platform end to end (SMS, voice, authenticator app) in Java, jQuery and Oracle PL/SQL, raising OTP delivery success and cutting 2FA production incidents and login support tickets.",
                "Rolling out tightened 2FA security to 10M+ users across 1000+ clients through PL/SQL batch jobs and phased releases with zero downtime and no rollbacks, increasing 2FA enrollment and reducing account takeover incidents.",
                "Modernizing the front end: upgraded Node.js and the toolchain (esbuild, ESLint, Prettier, TypeScript), introduced Jest unit testing, and migrated legacy callbacks to async/await across 240+ files.",
                "Securely integrated a third‑party banking UI, isolating untrusted script execution to protect the platform and its users from XSS and data‑exposure risks"
            ]
        },
        {
            title: "Product Engineering Intern",
            organization: "Proacure",
            startDate: "2023-11-01",
            endDate: "2024-08-01",
            location: "Pleasanton, California (Remote)",
            about: "Procurement analytics firm using intelligent automation and AI",
            description: [
                "Re‑designed the backend from Express.js to async FastAPI (Python) with Postgres and SQLAlchemy ORM, offloading long‑running background jobs to separate threads.",
                "Built a responsive React.js and Tailwind CSS frontend: an analytics dashboard with charts and statistics, a product purchase page generated from PDF contract documents, and an AI chat assistant that can place purchases for users.",
                "Set up an in‑memory cache for heavy API requests and developed efficient search algorithms for structured data, improving API response time by 80%.",
                "Built the complete RAG pipeline on Postgres and integrated OpenAI gpt‑3.5‑turbo to parse unstructured contract documents.",
                "Wrote test cases and deployed the 3‑tier setup on AWS EC2 with an ASGI server behind an nginx proxy."
            ]
        }
    ]

    return <Section title={"experience"}>
        <div className={"expBlock"}>
            <ul>
                {
                    experiences.map(experience => <Exp experience={experience}></Exp>)
                }
            </ul>
        </div>
    </Section>
}