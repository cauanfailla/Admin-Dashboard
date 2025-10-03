import { Link } from "react-router-dom"
export default function CallBtn({text, px, py}) {
    return (
        <div>
            <Link to="/register" className={`${px} ${py} rounded-md text-white bg-sky-700 hover:bg-sky-800`}>{text}</Link>
        </div>
        
    )
}