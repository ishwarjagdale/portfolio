import {Section} from "../utils/Section.jsx";

export function Certifications() {
    return <Section title={"certifications"}>
        <div className={"certBlock"}>
            <ul>
                <li><a href={"https://www.credly.com/badges/20dab340-f404-4d0e-b83e-a470bb046c8c"}>Claude Code Architect Foundations (CCAF)</a></li>
                <li><a href={"https://learn.microsoft.com/en-us/users/ishwar-jagdale-infosys/credentials/34ac01037f06ac33"}>GitHub Copilot Fundamentals (GH-300)</a></li>
                <li><a href={"https://cp.certmetrics.com/amazon/en/public/verify/credential/1b65f73b308e4bd7ae967a111114fb87"}>AWS Certified Cloud Practitioner</a></li>
            </ul>
        </div>
    </Section>
}