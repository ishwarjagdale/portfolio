export function View({name, children}) {
    return <>
        <div className={"hidden lg:block lg:h-80"}></div>
        <div id={name} className={"w-full py-20"}>
            <span className={"mb-10 block text-gray-600 font-[Jetbrains_Mono] text-xl"}>{name}</span>
            {children}
        </div>
    </>
}