import {getDate} from "../utils.js";
import {View} from "./View.jsx";
import {Skill} from "./SkillsView.jsx";

export function ExperienceView() {
    const experiences = [
        {
            title: "Specialist Programmer",
            organization: "Infosys Ltd.",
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
            ],
            skills: ["Java", "SQL (Oracle PL/SQL)", "Spring MVC", "TypeScript", "JIRA (Agile sprints)", "..."],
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
            ],
            skills: ["Python", "React", "RAG", "OpenAI API", "Postgres", "AWS (EC2)", "..."]
        }
    ]

    return <View name={"experience"}>
        <ul className={"flex flex-col w-full gap-20"}>
            {
                experiences.map(experience => <li
                    key={`exp-${experience.organization}-${experience.startDate}`}>
                    <h3 className={"flex items-center font-[Space_Grotesk] text-2xl flex-wrap"}>
                        {experience.title}
                        <span className={"dot"}/>
                        <span className={"text-teal-400"}>{experience.organization}</span>
                    </h3>
                    <div className={"flex items-center text-sm font-[Jetbrains_Mono] text-gray-400 flex-wrap"}>
                        <span>{getDate(experience.startDate)}</span>
                        <span className={"dash"}/>
                        <span>{experience.endDate ? getDate(experience.endDate) : "Present"}</span>
                        <span className={"dot small"}/>
                        <span>{experience.location}</span>
                    </div>
                    <p className={"my-2 font-[DM_Sans] text-sm text-gray-300"}>{experience.about}</p>
                    <ul>
                        {
                            experience.description.map(description => <li key={description.toString()}
                                                                          className={"my-2 text-gray-400 font-[DM_Sans]"}>
                                <p className={"text-sm text-justify"}>
                                    <span className={"mr-2"}>&gt;</span> {description}
                                </p>
                            </li>)
                        }
                    </ul>
                    {
                        !!experience.skills.length &&
                        <div className={"flex items-center mt-4 flex-wrap text-xs gap-2"}>
                            {
                                experience.skills.map(value =>
                                    <Skill key={`skill-${value}-expView`} highlighted name={value}/>
                                )
                            }
                        </div>
                    }
                </li>)
            }
        </ul>
    </View>
}