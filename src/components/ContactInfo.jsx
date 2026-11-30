import {Section} from "../utils/Section.jsx";

export function ContactInfo() {
    return <Section title={"contactInfo"}>
        <div className={"infoBlock"}>
            <a className={"info"} href={"mailto:ishwarjagdale50@gmail.com"}>✉ ishwarjagdale50@gmail.com</a>
            <span className={"info"}>Pune, Maharashtra, India</span>
        </div>
    </Section>
}