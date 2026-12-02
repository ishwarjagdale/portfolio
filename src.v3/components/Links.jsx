import {Icon} from "./Icon.jsx";

export function Links() {
    return <section className={"flex flex-1 flex-wrap items-center py-2 gap-4 w-full"}>
        {
            Object.entries({
                github: "https://github.com/ishwarjagdale",
                linkedin: "https://www.linkedin.com/in/ishwar-jagdale",
                instagram: "https://www.instagram.com/ishwarjagdale_/"
            }).map(([icon, link]) =>
                <a href={link} target={"_blank"} key={icon}
                   className={"icons hover:text-teal-400 cursor-pointer flex items-center justify-center"}>
                    <Icon name={icon} size={"24px"}/>
                </a>)
        }
        <a href={"/Ishwar_Jagdale_Resume.pdf"} target="_blank" key={"resume"}
           className={"font-[Space_Grotesk] border-2 text-sm rounded-full p-1 px-4 " +
               "hover:bg-teal-400 hover:border-teal-400 hover:text-black hover:font-bold transition-all duration-300"}>
            resume.pdf ↗
        </a>
    </section>
}