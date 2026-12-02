import {Links} from "./Links.jsx";

export function NameCard() {
    return <>
        <section className={"flex flex-col gap-2 w-full font-[Space_Grotesk]"}>
            <h1 className={"text-white text-4xl lg:text-6xl font-bold"}>Ishwar Jagdale</h1>
            <h3 className={"text-sm lg:text-xl text-teal-400 font-[Jetbrains_Mono]"}>Software Developer</h3>
        </section>
        <section>
            <p className={"text-xl tracking-wider font-[DM_Sans] relative"}>
                <span className={"opacity-40 absolute hidden sm:block -left-8 text-6xl"}>"</span>
                I build web products end-to-end — from the database schema to the last easing curve — and I care
                most
                about the parts users never notice: fast loads, honest errors, boring deploys.
                <span className={"opacity-40 absolute hidden sm:block -right-8 md:right-8 text-6xl"}>"</span>
            </p>
        </section>
        <Links/>
    </>
}