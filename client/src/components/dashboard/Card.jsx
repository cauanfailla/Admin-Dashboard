export default function Card({children, className}) {
    const base = "flex flex-col flex-1 bg-card rounded-lg shadow-[0px_0px_2px_rgba(0,0,0,0)] shadow-shadow"
    return (
        <div className={`${base} ` + className}>
            {children}
        </div>
    )
}