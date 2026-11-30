export function Section({title, className, children}) {
    return <div className={className}>
        { title && <span className={"sectionTitle"}>{title}</span> }
        {children}
    </div>
}