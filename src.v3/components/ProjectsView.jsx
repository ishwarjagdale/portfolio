import {View} from "./View.jsx";

export function ProjectsView() {
    const projects = [
        {
            code: "BayMax",
            name: "Digital Well-being and Desktop Companion",
            link: "https://github.com/ishwarjagdale/reactron-project",
            description: "BayMax is a ReactJS desktop application packaged with the Electron framework. " +
                "Utilizes Python to use Windows API and communicate via IPC. " +
                "It tracks and visualizes the user’s screen time and application usage over time. " +
                "Offers features such as focus mode, and eye blinking rate maintainer for better care."
        },
        {
            code: "sysmon",
            name: "Server Resource Monitoring Tool",
            link: "https://github.com/ishwarjagdale/sys.mon",
            description: "Built a ReactJS application that monitors the server’s computing, storage, and memory resources, and alerts the owner of the downtimes and overloads. " +
                "Implemented a Python script that communicates with OS, sends data over Websocket to the front end, and informs server’s uptime by heartbeat mechanism. " +
                "Visualizes live data stream of resource usages as graphs using ChartJS."
        }
    ];
    return <View name={"projects"}>
        <ul className={"flex flex-col w-full gap-20"}>
            {
                projects.map(project => <li key={project.code + " " + project.name}>
                    <h3 className={"flex items-center font-[Space_Grotesk] text-2xl flex-wrap"}>
                        <span className={"text-teal-400"}>{project.code}</span>
                        {project.name && project.code && <span className={"dot"}/>}
                        {project.name}
                    </h3>
                    <div className={"flex items-center text-sm font-[Jetbrains_Mono] text-gray-400 flex-wrap"}>
                        {project.link && <a className={"hover:underline"} href={project.link}
                                            target={"_blank"}>{project.link} ↗</a>}
                    </div>
                    <p className={"my-2 font-[DM_Sans] text-sm text-gray-300"}>{project.description}</p>
                </li>)
            }
        </ul>
    </View>;
}