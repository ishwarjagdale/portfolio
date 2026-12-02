import {View} from "./View.jsx";

export function CertificationsView() {
    const certifications = [
        {
            code: "CCAF",
            name: "Claude Code Architect Foundations",
            link: "https://www.credly.com/badges/20dab340-f404-4d0e-b83e-a470bb046c8c",
            year: "2026"
        },
        {
            code: "GH-300",
            name: "GitHub Copilot Fundamentals",
            link: "https://learn.microsoft.com/en-us/users/ishwar-jagdale-infosys/credentials/34ac01037f06ac33",
            year: "2026"
        },
        {
            code: "CLF-C02",
            name: "AWS Certified Cloud Practitioner",
            link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/1b65f73b308e4bd7ae967a111114fb87",
            year: "2026"
        }
    ];
    return <View name={"certifications"}>
        <ul className={"flex flex-col w-full gap-20"}>
            {
                certifications.map(certification => <li key={certification.code + " " + certification.name}>
                    <h3 className={"flex items-center font-[Space_Grotesk] text-2xl flex-wrap"}>
                        {certification.name}
                        {certification.name && certification.code && <span className={"dot"}/>}
                        <span className={"text-teal-400"}>{certification.code}</span>
                    </h3>
                    <div className={"flex flex-col items-start text-sm font-[Jetbrains_Mono] text-gray-400 flex-wrap"}>
                        <span>{certification.year}</span>
                        {certification.link && <a className={"hover:underline break-all"} href={certification.link}
                                            target={"_blank"}>{certification.link} ↗</a>}
                    </div>
                </li>)
            }
        </ul>
    </View>
}