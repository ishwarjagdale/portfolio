import {useEffect} from "react";

export function Navigator({order}) {
    const handleClick = () => {
        const hash = window.location.hash;
        if (!hash) return;

        const previous = document.querySelector(`a.activeNavigation`);
        if (previous) previous.classList.remove('activeNavigation');

        const current = document.querySelector(`a[href='${hash}']`);
        if (current) current.classList.add('activeNavigation');
    }

    useEffect(() => {
        handleClick();
        window.addEventListener('hashchange', handleClick)
        return () => {
            window.removeEventListener('hashchange', handleClick);
        }
    }, [])

    return <div className={"hidden md:flex backdrop-blur-sm gap-8 max-w-5xl px-20 py-2 w-full rounded-full mx-auto " +
        "items-center justify-between fixed bottom-8 right-0 left-0 font-[Jetbrains_mono]"}>
        {
            order.map(view =>
                <a key={view + "NavigatorLink"} onClick={handleClick} className={"hover:text-teal-400"} href={`#${view}`}>&lt;{view}/&gt;</a>
            )
        }
    </div>

}