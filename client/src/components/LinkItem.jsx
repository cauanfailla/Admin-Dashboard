import { Link } from "react-router-dom"

export default function LinkItems({to, variant, title, size}) {
    const styles = {
        primary: "border-l",
        mark: "rounded-md text-[0.9rem] text-white bg-sky-700 hover:bg-sky-800",
        hidden: "hidden"
    }
    return (
        <Link to={to} className={`${styles[variant]} ${size}`}>{title}</Link>
    )
}