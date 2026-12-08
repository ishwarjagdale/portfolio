import {View} from "./View.jsx";

export function Skill({name, highlighted = false}) {
    return <span
                 className={"cursor-pointer font-medium rounded-full border-2 text-gray-400 p-0.5 px-4 " +
                     (highlighted ? " hover:border-white text-white opacity-60 hover:opacity-100 " : " border-gray-400 bg-transparent ") +
                     "hover:font-medium hover:border-white hover:text-white"}>
                                    {name}
                                </span>
}

export function SkillsView() {
    const skills = {
        AI: ["GitHub Copilot", "Claude", "OpenAI API", "RAG"],
        Languages: ["Java", "JavaScript", "TypeScript", "Python", "SQL (Oracle PL/SQL)"],
        "Frameworks and runtimes": ["React", "Spring", "Spring MVC", "Spring Boot", "Express.js", "FastAPI", "Node.js"],
        Web: ["REST APIs", "HTML", "CSS", "Tailwind CSS"],
        Databases: ["Oracle", "PostgreSQL", "SQLAlchemy ORM"],
        "Cloud and tools": ["AWS (EC2)", "Jenkins (CI/CD)", "Jest", "esbuild", "nginx", "Git", "Jira (Agile sprints)"],
    }

    return <View name={"skills"}>
        {
            Object.entries(skills).map(([key, value]) =>
                <div key={`${key}-skill-section`}
                     className={"flex flex-col items-start flex-wrap mb-10 gap-4 text-sm font-[Jetbrains_Mono]"}>
                    <span className={"border-teal-400 text-white font-medium rounded-full"}>
                        {key}</span>
                    <div className={"flex items-center flex-wrap gap-2"}>
                        {
                            value.map(value =>
                                <Skill key={`skills-${value}-skillView`} name={value}/>
                            )
                        }
                    </div>
                </div>)
        }
    </View>
}