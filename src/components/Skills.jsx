import {Section} from "../utils/Section.jsx";

export function Skills() {
    return <Section title={"skills"}>
            <div className={"skillBlock"}>
                <span className={"skillLabel"}>Languages</span>
                {["Java", "JavaScript", "TypeScript", "Python", "SQL (Oracle PL/SQL)"]
                    .map((skill) => <span className={"skill"}>{skill}</span>)}
            </div>

            <div className={"skillBlock"}>
                <span className={"skillLabel"}>Web</span>
                {["REST APIs", "HTML", "CSS", "Tailwind CSS"]
                    .map((skill) => <span className={"skill"}>{skill}</span>)}
            </div>

            <div className={"skillBlock"}>
                <span className={"skillLabel"}>Frameworks & Runtimes</span>
                {["React", "Spring", "Spring MVC", "Spring Boot", "Express.js", "FastAPI", "Node.js"]
                    .map((skill) => <span className={"skill"}>{skill}</span>)}
            </div>

            <div className={"skillBlock"}>
                <span className={"skillLabel"}>Databases</span>
                {["Oracle", "PostgreSQL", "SQLAlchemy ORM"]
                    .map((skill) => <span className={"skill"}>{skill}</span>)}
            </div>

            <div className={"skillBlock"}>
                <span className={"skillLabel"}>Cloud & Tools</span>
                {["AWS (EC2)", "Jenkins (CI/CD)", "Jest", "esbuild", "nginx", "Git", "Jira (Agile sprints)"]
                    .map((skill) => <span className={"skill"}>{skill}</span>)}
            </div>

            <div className={"skillBlock"}>
                <span className={"skillLabel"}>AI</span>
                {["GitHub Copilot", "Claude", "OpenAI API", "RAG"]
                    .sort()
                    .map((skill) => <span className={"skill"}>{skill}</span>)}
            </div>
    </Section>
}