import { Link } from "react-router-dom"

export default function HeaderLink({to, icon, title}) {

    return (
        <Link to={to}>
            <div className="flex gap-2 text-sm items-center rounded-lg cursor-pointer py-2 px-3 hover:bg-bg">
                {icon}
                {title}
                
            </div>
        </Link>
    )
}